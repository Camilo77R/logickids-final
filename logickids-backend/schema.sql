-- ============================================================
-- LOGICKIDS — BASE DE DATOS v2.1 (FINAL PARA SUPABASE)
-- Proyecto de Grado — Universidad del Cauca
-- Stack: PostgreSQL / Supabase
-- ============================================================
-- CORRECCIONES RESPECTO A v2:
--   1. access_code ahora tiene DEFAULT '' para que el trigger
--      pueda dispararse cuando el backend no lo incluye en el INSERT.
--   2. ORDER BY eliminado de la vista v_child_weekly_progress.
--      PostgreSQL ignora ORDER BY en vistas; el orden va en la query
--      del backend que consume la vista.
--   3. stars_total movido de achievements a children.
--      Las estrellas son un atributo del niño, no de un logro específico.
--      achievements queda solo para logros desbloqueados.
-- ============================================================

-- ============================================================
-- TABLA 1: users
-- Adultos responsables del sistema.
-- Una sola tabla con campo role para tutor y padre porque:
--   - Mismo flujo de autenticación
--   - Misma estructura de perfil
--   - Agregar role='admin' en el futuro = solo un valor más
-- ============================================================
CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(150) UNIQUE NOT NULL,
    password_hash   TEXT NOT NULL,           -- bcrypt, nunca texto plano
    role            VARCHAR(10) NOT NULL
                    CHECK (role IN ('tutor', 'parent')),
    institution     VARCHAR(150),            -- opcional para padres, común en tutores
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE users IS
    'Adultos responsables. role=tutor gestiona grupos en institución. '
    'role=parent gestiona sus hijos. Mismo flujo de auth para ambos. '
    'Escalable: agregar role=admin sin migración.';
COMMENT ON COLUMN users.role IS
    'tutor: ve métricas de su grupo, puede tener múltiples grupos. '
    'parent: ve métricas de sus hijos. Flujo idéntico en el MVP.';

-- ============================================================
-- TABLA 2: groups
-- Grupos de niños por tutor o padre.
-- Por qué existe: el tutor puede tener más de un grupo (3ro A, 3ro B).
-- En el MVP cada usuario tiene un grupo por defecto (is_default=TRUE).
-- Esto permite escalar a múltiples grupos sin rediseñar la DB.
-- ============================================================
CREATE TABLE groups (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name            VARCHAR(100) NOT NULL DEFAULT 'Mi grupo',
    description     VARCHAR(255),
    is_default      BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE groups IS
    'Grupos de niños por tutor o padre. En MVP cada usuario tiene un grupo '
    'por defecto (is_default=TRUE). Escala a múltiples grupos sin cambiar '
    'otras tablas. Para padres el grupo se llama "Mis hijos" en el frontend.';

CREATE INDEX idx_groups_user_id ON groups (user_id);

-- ============================================================
-- TABLA 3: children
-- Los niños que juegan. Sin email ni contraseña.
-- Acceden solo con access_code de 6 caracteres.
--
-- DECISIONES DE DISEÑO:
--   - age (INTEGER) en lugar de birth_date (DATE): más simple para
--     el tutor al registrar. Rango 5-13 para ser inclusivos con
--     niños adelantados o atrasados. Frontend advierte si está
--     fuera de 7-10 pero no bloquea.
--   - access_code DEFAULT '': necesario para que el trigger
--     generate_child_code pueda dispararse. Con NOT NULL sin DEFAULT,
--     PostgreSQL rechaza el INSERT antes del trigger.
--   - stars_total: acumulado de estrellas ganadas en sesiones.
--     Vive en children (no en achievements) porque es un atributo
--     del niño, no de un logro específico.
--   - group_id en lugar de user_id: permite mover niños entre
--     grupos sin perder datos históricos.
-- ============================================================
CREATE TABLE children (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id            UUID NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    name                VARCHAR(100) NOT NULL,

    -- age en lugar de birth_date: más simple en el formulario del tutor.
    -- Rango 5-13. Frontend advierte si está fuera del rango objetivo 7-10.
    age                 INTEGER NOT NULL
                        CHECK (age BETWEEN 5 AND 13),

    -- Color hex del avatar. El niño lo personaliza desde la app móvil.
    avatar_color        VARCHAR(7) NOT NULL DEFAULT '#3B82F6',

    -- DEFAULT '' necesario: sin él, PostgreSQL rechaza el INSERT
    -- antes de que el trigger generate_child_code pueda correr.
    access_code         VARCHAR(6) UNIQUE NOT NULL DEFAULT '',

    -- Límite de tiempo de juego por día. El tutor lo configura (5-120 min).
    daily_limit_minutes INTEGER NOT NULL DEFAULT 30
                        CHECK (daily_limit_minutes BETWEEN 5 AND 120),

    -- NUEVOS CAMPOS PARA SUPERVISIÓN (Proyecto de Grado Focus)
    -- is_session_active: el niño solo puede jugar si el tutor activa la sesión.
    is_session_active   BOOLEAN NOT NULL DEFAULT FALSE,
    session_started_at  TIMESTAMPTZ,

    -- CORRECCIÓN v2.1: stars_total vive aquí, no en achievements.
    -- Las estrellas son un atributo del niño, no de un logro específico.
    -- Se incrementa al finalizar cada sesión según el desempeño.
    stars_total         INTEGER NOT NULL DEFAULT 0,

    is_active           BOOLEAN NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE children IS
    'Niños registrados. Acceden con access_code (sin email ni contraseña). '
    'Apuntan a un grupo para soportar múltiples grupos. Edad con rango '
    'flexible 5-13, el frontend advierte si está fuera de 7-10.';
COMMENT ON COLUMN children.access_code IS
    '6 caracteres únicos. Caracteres: A-Z y 2-9 (sin 0/O/1/I para evitar '
    'confusión visual). Se genera automáticamente con el trigger trg_gen_child_code. '
    'El DEFAULT "" es necesario para que el trigger pueda dispararse.';
COMMENT ON COLUMN children.stars_total IS
    'Estrellas acumuladas del niño en todas sus sesiones. Se incrementa al '
    'finalizar cada sesión: 3⭐ si precisión ≥90%, 2⭐ si ≥70%, 1⭐ si ≥50%, 0 si <50%. '
    'Vive en children (no en achievements) porque es un atributo del niño.';
COMMENT ON COLUMN children.daily_limit_minutes IS
    'Límite de minutos de juego por día. Default 30. El tutor o padre puede '
    'cambiarlo entre 5 y 120 minutos. El trigger accumulate_daily_play lo controla.';
COMMENT ON COLUMN children.is_session_active IS
    'Control de supervisión: TRUE si el tutor ha abierto la sesión para este niño.';
COMMENT ON COLUMN children.session_started_at IS
    'Momento en el que el tutor abrió la sesión. Útil para auditoría y expiración.';

CREATE INDEX idx_children_group_id ON children (group_id);

-- ============================================================
-- TABLA 4: game_sessions
-- Una partida completa. Resumen de lo que pasó.
-- Los detalles de cada acción están en game_events.
--
-- minigame_id como VARCHAR permite agregar nuevos juegos sin migrar.
-- status cubre los 3 casos posibles de una sesión:
--   active:    el niño está jugando ahora mismo
--   completed: terminó el nivel correctamente
--   abandoned: cerró la app o se agotó el tiempo diario
-- ============================================================
CREATE TABLE game_sessions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id        UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,

    -- VARCHAR permite agregar nuevos minijuegos sin migrar la DB.
    -- Ejemplos: 'logic_blocks', 'number_rush', 'pattern_match'
    minigame_id     VARCHAR(50) NOT NULL,

    -- Nivel de dificultad: 1=Fácil, 2=Normal, 3=Difícil, 4=Experto
    difficulty      INTEGER NOT NULL CHECK (difficulty BETWEEN 1 AND 4),

    started_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ended_at        TIMESTAMPTZ,            -- NULL mientras está active

    -- Resumen de resultados (los detalles granulares están en game_events)
    score           INTEGER NOT NULL DEFAULT 0,
    correct_count   INTEGER NOT NULL DEFAULT 0,
    wrong_count     INTEGER NOT NULL DEFAULT 0,
    max_combo       INTEGER NOT NULL DEFAULT 0,

    -- active: jugando | completed: terminó | abandoned: salió sin terminar
    status          VARCHAR(20) NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'completed', 'abandoned')),

    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE game_sessions IS
    'Una partida completa. Es el resumen. Los detalles de cada acción '
    'están en game_events. minigame_id como VARCHAR permite agregar '
    'juegos nuevos sin migrar la DB.';

CREATE INDEX idx_game_sessions_child_id  ON game_sessions (child_id);
CREATE INDEX idx_game_sessions_started_at ON game_sessions (started_at DESC);

-- ============================================================
-- TABLA 5: game_events
-- Cada acción individual del niño durante una partida.
-- Esta tabla es el corazón de las métricas pedagógicas.
--
-- skill_tag se llenará cuando se definan los minijuegos.
-- Permite decir "María falla en clasificación (45%) pero
-- sobresale en secuencias (92%)".
--
-- reaction_time_ms: milisegundos desde que apareció el estímulo
-- hasta que el niño respondió. Mide velocidad de procesamiento lógico.
-- ============================================================
CREATE TABLE game_events (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id       UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,

    event_type       VARCHAR(30) NOT NULL
                     CHECK (event_type IN (
                         'correct_answer',   -- Acertó la pregunta/desafío
                         'wrong_answer',     -- Falló
                         'time_out',         -- Se le acabó el tiempo en esa pregunta
                         'level_up',         -- Subió de nivel dentro del minijuego
                         'combo_broken'      -- Se rompió la racha de aciertos
                     )),

    -- Habilidad lógica que evalúa este evento.
    -- Se define al diseñar los minijuegos.
    -- Ejemplos: 'secuencia_numerica', 'clasificacion_color', 'patron_visual'
    skill_tag        VARCHAR(50),

    -- Tiempo de respuesta en milisegundos (mide velocidad de procesamiento)
    reaction_time_ms INTEGER,

    points_earned    INTEGER NOT NULL DEFAULT 0,
    combo_at_event   INTEGER NOT NULL DEFAULT 0,    -- Racha en ese momento
    occurred_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE game_events IS
    'Cada acción individual durante una partida. Fuente de las '
    'recomendaciones pedagógicas: permite saber en qué skill_tag falla '
    'el niño, qué tan rápido responde, cómo evoluciona su racha.';
COMMENT ON COLUMN game_events.skill_tag IS
    'Habilidad lógica evaluada en este evento. Se define al diseñar los '
    'minijuegos. Ejemplos: secuencia_numerica, clasificacion_color, '
    'patron_visual. Permite al tutor ver "María falla en clasificación (45%)".';

CREATE INDEX idx_game_events_session_id ON game_events (session_id);

-- ============================================================
-- TABLA 6: achievements
-- Logros que el niño desbloquea.
-- CORRECCIÓN v2.1: ya NO tiene stars_total (se movió a children).
-- Esta tabla solo registra qué logros tiene el niño y cuándo los desbloqueó.
-- El catálogo de logros (qué significa cada achievement_key) vive en
-- el frontend/juego, no en la DB: agregar logros nuevos no requiere migración.
-- ============================================================
CREATE TABLE achievements (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id        UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,

    -- Clave del logro. El catálogo vive en el frontend.
    -- Ejemplos: 'first_game', 'combo_10', 'perfect_run', 'week_streak'
    achievement_key VARCHAR(50) NOT NULL,

    unlocked_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Un niño no puede tener el mismo logro dos veces
    UNIQUE (child_id, achievement_key)
);

COMMENT ON TABLE achievements IS
    'Logros desbloqueados por cada niño. El catálogo de logros (qué '
    'significa cada achievement_key) vive en el frontend/juego, no en '
    'la DB: agregar logros nuevos no requiere migración de la DB.';
COMMENT ON COLUMN achievements.achievement_key IS
    'Clave del logro. Ejemplos: first_game, combo_5, combo_10, '
    'perfect_run, week_streak, speed_star, comeback. '
    'El frontend traduce esta clave al texto e ícono que ve el niño.';

CREATE INDEX idx_achievements_child_id ON achievements (child_id);

-- ============================================================
-- TABLA 7: daily_play_log
-- Registro de cuánto ha jugado el niño cada día.
-- Permite aplicar el límite diario (children.daily_limit_minutes).
-- UNIQUE (child_id, play_date) garantiza un registro por día por niño.
-- Se acumula automáticamente con el trigger trg_accumulate_play_time.
-- ============================================================
CREATE TABLE daily_play_log (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id        UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
    play_date       DATE NOT NULL DEFAULT CURRENT_DATE,
    minutes_played  INTEGER NOT NULL DEFAULT 0,

    UNIQUE (child_id, play_date)
);

COMMENT ON TABLE daily_play_log IS
    'Minutos jugados por niño por día. Se usa para controlar el límite '
    'diario configurado en children.daily_limit_minutes. El trigger '
    'trg_accumulate_play_time lo actualiza automáticamente al cerrar sesión.';

CREATE INDEX idx_daily_play_log_child_date
    ON daily_play_log (child_id, play_date);

-- ============================================================
-- TABLA 8: notifications
-- Feed de actividad reciente en el dashboard del tutor/padre.
-- NO son push notifications. Solo registros in-app.
-- El trigger trg_notify_achievement crea una entrada automáticamente
-- cuando el niño desbloquea un logro.
-- ============================================================
CREATE TABLE notifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    child_id        UUID REFERENCES children(id) ON DELETE SET NULL,

    type            VARCHAR(30) NOT NULL
                    CHECK (type IN (
                        'achievement_unlocked',  -- Niño ganó un logro
                        'session_completed',     -- Niño terminó una partida
                        'limit_reached'          -- Niño alcanzó su límite diario
                    )),

    message         TEXT NOT NULL,              -- Texto legible para el tutor
    is_read         BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE notifications IS
    'Feed de actividad in-app para el tutor/padre. El tutor ve '
    '"Juan ganó ⭐ hace 2 horas" en su dashboard. No son push '
    'notifications. Escalable: nuevos tipos se agregan al CHECK.';

CREATE INDEX idx_notifications_user_id
    ON notifications (user_id, is_read, created_at DESC);

-- ============================================================
-- TABLA 9: recommendations
-- Recomendaciones pedagógicas precomputadas.
-- Se generan al terminar cada sesión para no recalcularlas
-- en cada consulta del dashboard.
-- target_type distingue entre recomendación para un niño específico
-- o para el grupo completo.
-- ============================================================
CREATE TABLE recommendations (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- 'child' = recomendación para un niño individual
    -- 'group' = recomendación para el grupo completo
    target_type         VARCHAR(10) NOT NULL
                        CHECK (target_type IN ('child', 'group')),

    target_id           UUID NOT NULL,  -- child_id o group_id según target_type

    -- A qué habilidad aplica esta recomendación. NULL = recomendación general.
    skill_tag           VARCHAR(50),

    message             TEXT NOT NULL,  -- Texto legible para el tutor

    -- 'in_app'  = "Practica el Minijuego X en Nivel Y"
    -- 'outside' = Actividad fuera de la app que refuerza la habilidad
    recommendation_type VARCHAR(20) NOT NULL
                        CHECK (recommendation_type IN ('in_app', 'outside')),

    generated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    is_active           BOOLEAN NOT NULL DEFAULT TRUE
);

COMMENT ON TABLE recommendations IS
    'Recomendaciones pedagógicas para el tutor. Se generan al terminar '
    'cada sesión basándose en game_events y skill_tags. Incluye '
    'recomendaciones in_app (qué minijuego/nivel practicar) y outside '
    '(actividades fuera de la app).';

CREATE INDEX idx_recommendations_target
    ON recommendations (target_type, target_id, is_active);

-- ============================================================
-- TRIGGERS
-- ============================================================

-- ── Trigger 1: Generar access_code único al insertar un niño ──────────────
-- Por qué: el backend no necesita generar el código, la DB lo garantiza.
-- Caracteres usados: A-Z y 2-9 (sin 0/O/1/I para evitar confusión visual).
-- El loop garantiza unicidad antes de insertar.
CREATE OR REPLACE FUNCTION generate_child_code()
RETURNS TRIGGER AS $$
DECLARE
    chars       TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    new_code    VARCHAR(6);
    ya_existe   BOOLEAN;
BEGIN
    LOOP
        new_code := '';
        FOR i IN 1..6 LOOP
            new_code := new_code ||
                substr(chars, floor(random() * length(chars) + 1)::INT, 1);
        END LOOP;

        SELECT EXISTS(
            SELECT 1 FROM children WHERE access_code = new_code
        ) INTO ya_existe;

        EXIT WHEN NOT ya_existe;
    END LOOP;

    NEW.access_code := new_code;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- WHEN (IS NULL OR = ''): cubre tanto inserts sin access_code (DEFAULT '')
-- como inserts explícitos con access_code='' o NULL.
CREATE TRIGGER trg_gen_child_code
    BEFORE INSERT ON children
    FOR EACH ROW
    WHEN (NEW.access_code IS NULL OR NEW.access_code = '')
    EXECUTE FUNCTION generate_child_code();

-- ── Trigger 2: Actualizar updated_at automáticamente ─────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_children_updated_at
    BEFORE UPDATE ON children
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_groups_updated_at
    BEFORE UPDATE ON groups
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Trigger 3: Acumular minutos al cerrar sesión ──────────────────────────
-- Se dispara cuando status cambia de 'active' a 'completed' o 'abandoned'.
-- Suma la duración al daily_play_log del niño usando ON CONFLICT para
-- acumular si ya existe un registro del día.
CREATE OR REPLACE FUNCTION accumulate_daily_play()
RETURNS TRIGGER AS $$
DECLARE
    session_minutes INTEGER;
BEGIN
    IF OLD.status = 'active'
       AND NEW.status IN ('completed', 'abandoned')
       AND NEW.ended_at IS NOT NULL
    THEN
        session_minutes := GREATEST(
            0,
            EXTRACT(EPOCH FROM (NEW.ended_at - NEW.started_at)) / 60
        )::INTEGER;

        INSERT INTO daily_play_log (child_id, play_date, minutes_played)
        VALUES (NEW.child_id, NEW.started_at::DATE, session_minutes)
        ON CONFLICT (child_id, play_date)
        DO UPDATE SET
            minutes_played = daily_play_log.minutes_played + session_minutes;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_accumulate_play_time
    AFTER UPDATE ON game_sessions
    FOR EACH ROW EXECUTE FUNCTION accumulate_daily_play();

-- ── Trigger 4: Crear notificación al desbloquear un logro ─────────────────
-- Se dispara al insertar en achievements.
-- Sube al dashboard del tutor/padre automáticamente.
CREATE OR REPLACE FUNCTION notify_on_achievement()
RETURNS TRIGGER AS $$
DECLARE
    v_child_name    VARCHAR(100);
    v_user_id       UUID;
BEGIN
    SELECT c.name, g.user_id
    INTO   v_child_name, v_user_id
    FROM   children c
    JOIN   groups   g ON g.id = c.group_id
    WHERE  c.id = NEW.child_id;

    INSERT INTO notifications (user_id, child_id, type, message)
    VALUES (
        v_user_id,
        NEW.child_id,
        'achievement_unlocked',
        v_child_name || ' desbloqueó el logro: ' || NEW.achievement_key
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_notify_achievement
    AFTER INSERT ON achievements
    FOR EACH ROW EXECUTE FUNCTION notify_on_achievement();

-- ============================================================
-- VISTAS
-- ============================================================

-- ── Vista 1: Stats resumen por niño ───────────────────────────────────────
-- Para el dashboard principal del tutor: ver de un vistazo cómo va cada niño.
CREATE OR REPLACE VIEW v_child_stats AS
SELECT
    c.id                                                  AS child_id,
    c.name                                                AS child_name,
    c.group_id,
    g.user_id,
    c.daily_limit_minutes,
    c.stars_total,

    COUNT(gs.id)                                          AS total_sessions,

    COALESCE(SUM(gs.correct_count + gs.wrong_count), 0)  AS total_attempts,

    -- Precisión general: aciertos / total intentos × 100
    CASE
        WHEN COALESCE(SUM(gs.correct_count + gs.wrong_count), 0) > 0
        THEN ROUND(
            100.0 * SUM(gs.correct_count) /
            SUM(gs.correct_count + gs.wrong_count), 1
        )
        ELSE 0
    END                                                   AS accuracy_pct,

    -- Tiempo total jugado en minutos
    COALESCE(
        SUM(EXTRACT(EPOCH FROM (gs.ended_at - gs.started_at)) / 60)
        FILTER (WHERE gs.ended_at IS NOT NULL),
        0
    )::INTEGER                                            AS total_minutes_played,

    MAX(gs.started_at)                                    AS last_played_at

FROM children c
JOIN  groups g       ON g.id = c.group_id
LEFT JOIN game_sessions gs
    ON  gs.child_id = c.id
    AND gs.status IN ('completed', 'abandoned')
GROUP BY
    c.id, c.name, c.group_id, g.user_id, c.daily_limit_minutes, c.stars_total;

-- ── Vista 2: Stats por habilidad lógica ───────────────────────────────────
-- Para identificar fortalezas y debilidades por skill_tag.
-- Ejemplo: "María: secuencias 92% | clasificación 45%"
-- Es la fuente de las recomendaciones pedagógicas.
CREATE OR REPLACE VIEW v_child_skill_stats AS
SELECT
    gs.child_id,
    ge.skill_tag,
    COUNT(*)                                                        AS total_events,

    COUNT(*) FILTER (WHERE ge.event_type = 'correct_answer')       AS correct_count,
    COUNT(*) FILTER (WHERE ge.event_type = 'wrong_answer')         AS wrong_count,

    CASE
        WHEN COUNT(*) FILTER (
            WHERE ge.event_type IN ('correct_answer', 'wrong_answer')
        ) > 0
        THEN ROUND(
            100.0 * COUNT(*) FILTER (WHERE ge.event_type = 'correct_answer') /
            NULLIF(
                COUNT(*) FILTER (
                    WHERE ge.event_type IN ('correct_answer', 'wrong_answer')
                ), 0
            ), 1
        )
        ELSE 0
    END                                                             AS accuracy_pct,

    ROUND(
        AVG(ge.reaction_time_ms) FILTER (WHERE ge.reaction_time_ms IS NOT NULL)
    )                                                               AS avg_reaction_ms

FROM game_events    ge
JOIN game_sessions  gs ON gs.id = ge.session_id
WHERE ge.skill_tag IS NOT NULL
GROUP BY gs.child_id, ge.skill_tag;

-- ── Vista 3: Progreso semanal del niño ────────────────────────────────────
-- Para el gráfico de evolución en el perfil del niño y del tutor.
-- CORRECCIÓN v2.1: ORDER BY eliminado — no tiene efecto en vistas.
-- El ORDER BY va en la query del backend que consume esta vista.
CREATE OR REPLACE VIEW v_child_weekly_progress AS
SELECT
    gs.child_id,
    DATE_TRUNC('week', gs.started_at)   AS week_start,
    COUNT(gs.id)                        AS sessions_count,

    CASE
        WHEN SUM(gs.correct_count + gs.wrong_count) > 0
        THEN ROUND(
            100.0 * SUM(gs.correct_count) /
            SUM(gs.correct_count + gs.wrong_count), 1
        )
        ELSE 0
    END                                 AS weekly_accuracy_pct,

    ROUND(AVG(gs.max_combo), 1)        AS avg_max_combo

FROM game_sessions gs
WHERE gs.status = 'completed'
GROUP BY gs.child_id, DATE_TRUNC('week', gs.started_at);
-- ORDER BY va en el backend: ORDER BY child_id, week_start ASC

-- ── Vista 4: Stats del grupo completo ─────────────────────────────────────
-- Para el dashboard grupal del tutor: comparativa de todo el grupo.
CREATE OR REPLACE VIEW v_group_stats AS
SELECT
    g.id                                                    AS group_id,
    g.name                                                  AS group_name,
    g.user_id,

    COUNT(DISTINCT c.id)                                    AS total_children,
    COUNT(gs.id)                                            AS total_sessions,

    CASE
        WHEN COALESCE(SUM(gs.correct_count + gs.wrong_count), 0) > 0
        THEN ROUND(
            100.0 * SUM(gs.correct_count) /
            SUM(gs.correct_count + gs.wrong_count), 1
        )
        ELSE 0
    END                                                     AS group_accuracy_pct,

    MAX(gs.started_at)                                      AS last_activity_at

FROM groups g
LEFT JOIN children      c   ON c.group_id = g.id
LEFT JOIN game_sessions gs  ON gs.child_id = c.id
    AND gs.status IN ('completed', 'abandoned')
GROUP BY g.id, g.name, g.user_id;

-- ============================================================
-- SEED DATA — Para desarrollo y pruebas
-- ============================================================

INSERT INTO users (id, full_name, email, password_hash, role, institution)
VALUES
    ('aaaaaaaa-0000-0000-0000-000000000001',
     'Profe Laura Gómez', 'laura@logickids.dev',
     '$2b$10$placeholderHashParaDesarrollo', 'tutor', 'Colegio San José'),

    ('aaaaaaaa-0000-0000-0000-000000000002',
     'Carlos Martínez', 'carlos@logickids.dev',
     '$2b$10$placeholderHashParaDesarrollo', 'parent', NULL);

INSERT INTO groups (id, user_id, name, is_default)
VALUES
    ('cccccccc-0000-0000-0000-000000000001',
     'aaaaaaaa-0000-0000-0000-000000000001', '3ro Primaria A', TRUE),

    ('cccccccc-0000-0000-0000-000000000002',
     'aaaaaaaa-0000-0000-0000-000000000002', 'Mis hijos', TRUE);

-- access_code explícito en seed para facilitar pruebas.
-- En producción el trigger los genera automáticamente.
INSERT INTO children
    (id, group_id, name, age, avatar_color, access_code, daily_limit_minutes)
VALUES
    ('bbbbbbbb-0000-0000-0000-000000000001',
     'cccccccc-0000-0000-0000-000000000001',
     'María Pérez',    8, '#EF4444', 'MX4K2A', 30),

    ('bbbbbbbb-0000-0000-0000-000000000002',
     'cccccccc-0000-0000-0000-000000000001',
     'Juan García',    9, '#3B82F6', 'PQ8R3B', 30),

    ('bbbbbbbb-0000-0000-0000-000000000003',
     'cccccccc-0000-0000-0000-000000000001',
     'Ana López',      7, '#10B981', 'LN5T7C', 20),

    ('bbbbbbbb-0000-0000-0000-000000000004',
     'cccccccc-0000-0000-0000-000000000002',
     'Sofía Martínez', 8, '#F59E0B', 'WV2H9D', 45);
