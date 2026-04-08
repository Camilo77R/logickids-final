import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(process.cwd());
const pencilDir = path.join(repoRoot, 'design', 'pencil');

let idCounter = 0;

const nextId = (prefix) => `${prefix}${String(++idCounter).padStart(4, '0')}`;

const text = (content, x, y, options = {}) => ({
  type: 'text',
  id: options.id || nextId('txt'),
  x,
  y,
  content,
  fill: options.fill || '#F1F5F9',
  fontFamily: options.fontFamily || 'Inter',
  fontSize: options.fontSize || 16,
  fontWeight: options.fontWeight || '500',
  ...(options.width ? { width: options.width, textGrowth: options.textGrowth || 'fixed-width' } : {}),
  ...(options.lineHeight ? { lineHeight: options.lineHeight } : {}),
  ...(options.textAlign ? { textAlign: options.textAlign } : {}),
});

const frame = (name, x, y, width, height, options = {}) => ({
  type: 'frame',
  id: options.id || nextId('frm'),
  name,
  x,
  y,
  width,
  height,
  layout: options.layout || 'none',
  fill: options.fill || '#0D1526',
  ...(options.stroke ? { stroke: options.stroke } : {}),
  ...(options.cornerRadius !== undefined ? { cornerRadius: options.cornerRadius } : {}),
  ...(options.padding !== undefined ? { padding: options.padding } : {}),
  ...(options.gap !== undefined ? { gap: options.gap } : {}),
  ...(options.clip !== undefined ? { clip: options.clip } : {}),
  ...(options.effect ? { effect: options.effect } : {}),
  children: options.children || [],
});

const rect = (x, y, width, height, options = {}) => ({
  type: 'rectangle',
  id: options.id || nextId('rec'),
  x,
  y,
  width,
  height,
  fill: options.fill || '#131F35',
  ...(options.stroke ? { stroke: options.stroke } : {}),
  ...(options.cornerRadius !== undefined ? { cornerRadius: options.cornerRadius } : {}),
  ...(options.effect ? { effect: options.effect } : {}),
});

const gradient = (start, end, rotation = 135) => ({
  type: 'gradient',
  gradientType: 'linear',
  rotation,
  colors: [
    { color: start, position: 0 },
    { color: end, position: 1 },
  ],
});

const softShadow = (color = 'rgba(0,0,0,0.28)') => ({
  type: 'shadow',
  shadowType: 'outer',
  offset: { x: 0, y: 12 },
  blur: 32,
  color,
});

const web = {
  bg: '#060B18',
  surface: '#0D1526',
  surface2: '#131F35',
  surface3: '#1A2845',
  border: '#1F2B46',
  primary: '#6366F1',
  primaryLight: '#818CF8',
  secondary: '#A78BFA',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#38BDF8',
  text: '#F1F5F9',
  muted: '#94A3B8',
  subtle: '#4B5563',
};

const kids = {
  bgA: '#312E81',
  bgB: '#1E1B4B',
  accent: '#8B5CF6',
  alert: '#F59E0B',
  danger: '#EF4444',
  glass: '#FFFFFF1A',
  glassStrong: '#FFFFFF26',
  border: '#FFFFFF33',
  white: '#FFFFFF',
};

function webShell(id, name, x, y, contentBuilder) {
  const children = [
    rect(0, 0, 1440, 1024, { fill: web.bg }),
    rect(0, 0, 240, 1024, { fill: '#08111F' }),
    text('LogicKids', 32, 30, { fontSize: 28, fontWeight: '800' }),
    text('Tutor Portal', 32, 64, { fontSize: 13, fill: web.muted }),
  ];

  const navItems = ['Dashboard', 'Mi grupo', 'Estadísticas', 'Perfil'];
  navItems.forEach((label, index) => {
    const active = name.includes(label) || (name === 'WEB-04 Dashboard Tutor' && label === 'Dashboard');
    children.push(
      frame('', 20, 140 + index * 64, 200, 48, {
        fill: active ? '#131F35' : '#08111F',
        stroke: { fill: active ? web.primary : '#00000000', thickness: 1 },
        cornerRadius: 14,
      }),
      text(label, 40, 156 + index * 64, {
        fontSize: 15,
        fontWeight: active ? '700' : '500',
        fill: active ? web.text : web.muted,
      }),
    );
  });

  children.push(
    rect(240, 0, 1200, 84, { fill: '#09111F', stroke: { fill: web.border, thickness: { bottom: 1 } } }),
    text('Lun, 6 abr 2026', 1080, 32, { fontSize: 14, fill: web.muted }),
  );

  children.push(...contentBuilder());

  return frame(name, x, y, 1440, 1024, {
    id,
    fill: web.bg,
    children,
  });
}

function webStatCard(x, y, label, value, sub, accent) {
  return frame('', x, y, 210, 128, {
    fill: web.surface,
    stroke: { fill: web.border, thickness: 1 },
    cornerRadius: 20,
    effect: softShadow(),
    children: [
      rect(156, 20, 34, 34, { fill: `${accent}22`, cornerRadius: 10 }),
      text(label.toUpperCase(), 20, 24, { fontSize: 11, fontWeight: '700', fill: web.muted }),
      text(String(value), 20, 58, { fontSize: 32, fontWeight: '800' }),
      text(sub, 20, 94, { fontSize: 12, fill: web.muted }),
    ],
  });
}

function webCard(x, y, width, height, title, subtitle) {
  return frame('', x, y, width, height, {
    fill: web.surface,
    stroke: { fill: web.border, thickness: 1 },
    cornerRadius: 22,
    effect: softShadow(),
    children: [
      text(title, 24, 20, { fontSize: 20, fontWeight: '700' }),
      ...(subtitle ? [text(subtitle, 24, 48, { fontSize: 13, fill: web.muted })] : []),
    ],
  });
}

function authScreen(id, name, x, titleText, subtitleText, fields, footerText, extraBuilder) {
  const card = frame('', 510, 160, 420, 640, {
    fill: web.surface,
    stroke: { fill: web.border, thickness: 1 },
    cornerRadius: 28,
    effect: softShadow(),
    children: [
      rect(150, 36, 120, 48, { fill: gradient(web.primary, web.secondary), cornerRadius: 16 }),
      text('LogicKids', 173, 49, { fontSize: 22, fontWeight: '800' }),
      text(titleText, 40, 116, { fontSize: 30, fontWeight: '800' }),
      text(subtitleText, 40, 156, { fontSize: 14, fill: web.muted }),
    ],
  });

  let cursorY = 208;
  fields.forEach(({ label, value, hasError }) => {
    card.children.push(
      text(label, 40, cursorY, { fontSize: 13, fontWeight: '600', fill: web.muted }),
      frame('', 40, cursorY + 24, 340, 54, {
        fill: web.surface2,
        stroke: { fill: hasError ? web.danger : web.border, thickness: 1 },
        cornerRadius: 14,
        children: [text(value, 18, 18, { fontSize: 15, fill: hasError ? '#FCA5A5' : web.text })],
      }),
    );
    cursorY += 100;
  });

  if (extraBuilder) extraBuilder(card, cursorY);

  card.children.push(
    frame('', 40, 510, 340, 56, {
      fill: gradient(web.primary, '#4F46E5'),
      cornerRadius: 16,
      effect: softShadow('#312E8180'),
      children: [text('Continuar', 130, 18, { fontSize: 16, fontWeight: '700' })],
    }),
    text(footerText, 40, 592, { fontSize: 12, fill: web.subtle, width: 340 }),
  );

  return frame(name, x, 0, 1440, 1024, {
    id,
    fill: web.bg,
    children: [
      rect(0, 0, 1440, 1024, { fill: web.bg }),
      rect(260, 0, 920, 420, { fill: gradient('#6366F126', '#A78BFA10'), cornerRadius: 240 }),
      card,
    ],
  });
}

function buildWebLanding() {
  const children = [
    rect(0, 0, 1440, 1024, { fill: web.bg }),
    rect(0, 0, 1440, 78, { fill: '#07101ECC', stroke: { fill: web.border, thickness: { bottom: 1 } } }),
    text('LogicKids', 56, 24, { fontSize: 28, fontWeight: '800' }),
    frame('', 1130, 16, 122, 42, {
      fill: web.surface2,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 14,
      children: [text('Iniciar sesión', 18, 13, { fontSize: 14 })],
    }),
    frame('', 1268, 16, 118, 42, {
      fill: gradient(web.primary, web.secondary),
      cornerRadius: 14,
      children: [text('Registrarse', 24, 13, { fontSize: 14, fontWeight: '700' })],
    }),
    rect(120, 130, 1200, 340, { fill: gradient('#6366F118', '#A78BFA08'), cornerRadius: 36 }),
    frame('', 154, 168, 180, 32, {
      fill: '#6366F11A',
      stroke: { fill: '#6366F166', thickness: 1 },
      cornerRadius: 999,
      children: [text('PROYECTO DE GRADO', 26, 9, { fontSize: 12, fontWeight: '700', fill: web.primaryLight })],
    }),
    text('Aprende lógica jugando', 154, 234, { fontSize: 66, fontWeight: '800', width: 700 }),
    text('Plataforma educativa para desarrollar pensamiento computacional en niños mediante minijuegos adaptativos.', 154, 392, {
      fontSize: 22,
      fill: web.muted,
      width: 600,
      lineHeight: 1.35,
    }),
    frame('', 154, 500, 220, 66, {
      fill: '#8B5CF6',
      cornerRadius: 18,
      effect: softShadow('#8B5CF666'),
      children: [text('Ingreso jóvenes', 42, 22, { fontSize: 18, fontWeight: '700' })],
    }),
    frame('', 390, 500, 230, 66, {
      fill: web.surface2,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 18,
      children: [text('Soy tutor o padre', 40, 22, { fontSize: 18, fontWeight: '700' })],
    }),
    webCard(810, 214, 390, 252, '', ''),
  ];

  children.push(
    text('7-10', 854, 258, { fontSize: 42, fontWeight: '800', fill: web.primaryLight }),
    text('Años objetivo', 854, 304, { fontSize: 14, fontWeight: '700' }),
    text('6+', 996, 258, { fontSize: 42, fontWeight: '800', fill: web.success }),
    text('Habilidades', 996, 304, { fontSize: 14, fontWeight: '700' }),
    text('100%', 1108, 258, { fontSize: 42, fontWeight: '800', fill: web.secondary }),
    text('Personalizado', 1108, 304, { fontSize: 14, fontWeight: '700' }),
    text('Dashboard tutor', 854, 356, { fontSize: 16, fontWeight: '700' }),
    rect(854, 388, 300, 14, { fill: web.surface2, cornerRadius: 999 }),
    rect(854, 388, 214, 14, { fill: web.primary, cornerRadius: 999 }),
    text('Vista del progreso y recomendaciones en tiempo real.', 854, 420, { fontSize: 13, fill: web.muted, width: 260 }),
  );

  children.push(
    text('Todo lo que necesitas en un solo lugar', 120, 620, { fontSize: 36, fontWeight: '800' }),
    text('Herramientas pedagógicas para tutores, familias y niños.', 120, 666, { fontSize: 18, fill: web.muted }),
  );

  const features = [
    ['Pensamiento computacional', web.primary],
    ['Estadísticas en tiempo real', web.success],
    ['Gestión de grupos', web.secondary],
    ['Control parental', web.warning],
    ['Sistema de logros', web.danger],
    ['Recomendaciones pedagógicas', web.info],
  ];

  features.forEach(([label, accent], index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const sx = 120 + col * 392;
    const sy = 728 + row * 136;
    children.push(
      frame('', sx, sy, 360, 112, {
        fill: web.surface,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 20,
        children: [
          rect(22, 20, 40, 40, { fill: `${accent}20`, cornerRadius: 12 }),
          text(label, 82, 24, { fontSize: 17, fontWeight: '700', width: 240 }),
          text('Bloque funcional extraído de la landing real.', 82, 54, { fontSize: 13, fill: web.muted, width: 238 }),
        ],
      }),
    );
  });

  children.push(
    frame('', 1000, 872, 320, 108, {
      fill: gradient('#6366F122', '#A78BFA16'),
      stroke: { fill: '#6366F166', thickness: 1 },
      cornerRadius: 24,
      children: [
        text('¿Eres tutor o padre?', 28, 24, { fontSize: 22, fontWeight: '800' }),
        text('Crea tu cuenta gratis y empieza hoy.', 28, 56, { fontSize: 14, fill: web.muted }),
      ],
    }),
    text('© LogicKids · Universidad del Cauca', 120, 980, { fontSize: 12, fill: web.subtle }),
  );

  return frame('WEB-01 Landing', 0, 0, 1440, 1024, { id: 'web01', fill: web.bg, children });
}

function buildWebLogin() {
  return authScreen(
    'web02',
    'WEB-02 Login',
    1500,
    'Iniciar sesión',
    'Regresa al panel del tutor y revisa el progreso.',
    [
      { label: 'Correo electrónico', value: 'tu@correo.com' },
      { label: 'Contraseña', value: '••••••••', hasError: true },
    ],
    'Estado incluido: password con error para que el equipo tenga la variante crítica.',
    (card) => {
      card.children.push(text('Error: correo o contraseña inválidos', 40, 432, { fontSize: 12, fill: '#FCA5A5' }));
    },
  );
}

function buildWebRegister() {
  return authScreen(
    'web03',
    'WEB-03 Register',
    3000,
    'Crea tu cuenta',
    'Registro para tutores o familias con selección de rol.',
    [
      { label: 'Nombre completo', value: 'María García López' },
      { label: 'Correo electrónico', value: 'maria@colegio.edu.co' },
      { label: 'Contraseña', value: 'Mínimo 6 caracteres' },
      { label: 'Institución', value: 'Colegio Innovar del Cauca' },
    ],
    'Al registrarte aceptas los términos de uso de LogicKids.',
    (card) => {
      card.children.push(
        text('Soy...', 40, 200, { fontSize: 13, fontWeight: '600', fill: web.muted }),
        frame('', 40, 224, 162, 76, {
          fill: '#6366F11A',
          stroke: { fill: web.primary, thickness: 1 },
          cornerRadius: 16,
          children: [
            text('Tutor / Docente', 18, 18, { fontSize: 15, fontWeight: '700' }),
            text('Gestiono un salón', 18, 42, { fontSize: 12, fill: web.muted }),
          ],
        }),
        frame('', 218, 224, 162, 76, {
          fill: web.surface2,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 16,
          children: [
            text('Padre / Madre', 18, 18, { fontSize: 15, fontWeight: '700' }),
            text('Acompaño a mi hijo', 18, 42, { fontSize: 12, fill: web.muted }),
          ],
        }),
      );
    },
  );
}

function buildWebDashboard() {
  return webShell('web04', 'WEB-04 Dashboard Tutor', 0, 1100, () => [
    text('Buenas tardes, Camilo', 288, 118, { fontSize: 34, fontWeight: '800' }),
    text('lunes, 6 de abril de 2026', 288, 160, { fontSize: 14, fill: web.muted }),
    webStatCard(288, 208, 'Estudiantes', 12, 'en tu grupo', web.primary),
    webStatCard(516, 208, 'Logros', '48', 'acumulados', web.warning),
    webStatCard(744, 208, 'Tiempo', '310m', 'esta semana', web.success),
    webStatCard(972, 208, 'Precisión', '82%', 'promedio grupal', web.info),
    webCard(288, 370, 760, 556, 'Mi grupo', 'Resumen rápido de tus estudiantes'),
    webCard(1072, 370, 304, 246, 'Acciones rápidas', ''),
    webCard(1072, 640, 304, 286, 'LogicKids App', ''),
    ...[
      ['Valeria', '8 años · Límite 30 min/día', '#6366F1'],
      ['Tomás', '9 años · Límite 45 min/día', '#10B981'],
      ['Luna', '7 años · Límite 20 min/día', '#F59E0B'],
      ['Samuel', '10 años · Límite 30 min/día', '#EC4899'],
      ['Aitana', '6 años · Límite 15 min/día', '#38BDF8'],
    ].flatMap(([name, meta, color], index) => [
      rect(312, 438 + index * 90, 712, 70, { fill: web.surface2, cornerRadius: 16 }),
      rect(332, 452 + index * 90, 40, 40, { fill: color, cornerRadius: 999 }),
      text(name[0], 347, 462 + index * 90, { fontSize: 18, fontWeight: '800' }),
      text(name, 388, 452 + index * 90, { fontSize: 17, fontWeight: '700' }),
      text(meta, 388, 478 + index * 90, { fontSize: 12, fill: web.muted }),
      text('Ver', 956, 460 + index * 90, { fontSize: 13, fill: web.primaryLight, fontWeight: '700' }),
    ]),
    ...[
      ['Agregar nuevo niño', web.primary],
      ['Ver estadísticas del grupo', web.success],
      ['Logros del grupo', web.warning],
    ].flatMap(([label, accent], index) => [
      frame('', 1096, 430 + index * 58, 256, 46, {
        fill: web.surface2,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 14,
        children: [text(label, 20, 14, { fontSize: 14, fontWeight: '600' }), rect(220, 11, 24, 24, { fill: `${accent}20`, cornerRadius: 8 })],
      }),
    ]),
    text('Los niños ingresan con su código único y aquí aparecen sus logros.', 1096, 706, { fontSize: 13, fill: web.muted, width: 230 }),
    rect(1096, 760, 180, 10, { fill: web.surface3, cornerRadius: 999 }),
    rect(1096, 760, 144, 10, { fill: web.success, cornerRadius: 999 }),
    text('Sistema activo', 1096, 782, { fontSize: 12, fill: web.success, fontWeight: '700' }),
  ]);
}

function buildWebGroupEmpty() {
  return webShell('web05', 'WEB-05 Mi Grupo - Empty', 1500, 1100, () => [
    text('Mi grupo', 288, 118, { fontSize: 34, fontWeight: '800' }),
    text('0 estudiantes registrados', 288, 160, { fontSize: 14, fill: web.muted }),
    frame('', 1184, 112, 192, 50, {
      fill: gradient(web.primary, '#4F46E5'),
      cornerRadius: 16,
      children: [text('Agregar estudiante', 28, 16, { fontSize: 15, fontWeight: '700' })],
    }),
    frame('', 288, 224, 1088, 610, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 28,
      children: [
        text('👨‍🎓', 510, 150, { fontSize: 72, fontWeight: '800' }),
        text('Tu grupo está vacío', 426, 262, { fontSize: 34, fontWeight: '800' }),
        text('Agrega tu primer estudiante y genera su código de acceso.', 402, 316, { fontSize: 17, fill: web.muted, width: 320, textAlign: 'center' }),
        frame('', 420, 392, 248, 58, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 18,
          children: [text('Agregar primer estudiante', 34, 20, { fontSize: 17, fontWeight: '700' })],
        }),
      ],
    }),
  ]);
}

function buildWebGroupFilled() {
  const cards = [
    ['Valeria Sánchez', '#6366F1'],
    ['Tomás Muñoz', '#10B981'],
    ['Luna Castro', '#F59E0B'],
    ['Samuel Ruiz', '#EC4899'],
  ];

  return webShell('web06', 'WEB-06 Mi Grupo - Filled', 3000, 1100, () => [
    text('Mi grupo', 288, 118, { fontSize: 34, fontWeight: '800' }),
    text('4 estudiantes registrados', 288, 160, { fontSize: 14, fill: web.muted }),
    frame('', 288, 212, 340, 52, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 16,
      children: [text('Buscar estudiante...', 20, 16, { fontSize: 14, fill: web.subtle })],
    }),
    frame('', 1184, 112, 192, 50, {
      fill: gradient(web.primary, '#4F46E5'),
      cornerRadius: 16,
      children: [text('Agregar estudiante', 28, 16, { fontSize: 15, fontWeight: '700' })],
    }),
    ...cards.flatMap(([name, color], index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const sx = 288 + col * 380;
      const sy = 306 + row * 252;
      return [
        frame('', sx, sy, 344, 220, {
          fill: web.surface,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 22,
          children: [
            rect(24, 24, 44, 44, { fill: color, cornerRadius: 999 }),
            text(name[0], 39, 35, { fontSize: 18, fontWeight: '800' }),
            text(name, 84, 28, { fontSize: 18, fontWeight: '700' }),
            text('8 años · Límite 30 min', 84, 54, { fontSize: 12, fill: web.muted }),
            text('Código de acceso', 24, 96, { fontSize: 12, fill: web.muted }),
            frame('', 24, 118, 296, 46, {
              fill: web.surface2,
              stroke: { fill: web.border, thickness: 1 },
              cornerRadius: 14,
              children: [text('••••••', 20, 14, { fontSize: 16, fontWeight: '700', fill: web.primaryLight })],
            }),
            frame('', 24, 176, 296, 28, {
              fill: web.surface2,
              cornerRadius: 10,
              children: [text('Ver estadísticas', 92, 7, { fontSize: 13, fill: web.muted, fontWeight: '700' })],
            }),
          ],
        }),
      ];
    }),
    webCard(1072, 212, 304, 314, 'Código compartido', 'Vista resumida del patrón show/hide'),
    text('ABC123', 1100, 290, { fontSize: 30, fontWeight: '800', fill: web.primaryLight }),
    text('Mostrar, ocultar y copiar desde cada tarjeta.', 1100, 334, { fontSize: 13, fill: web.muted, width: 230 }),
    webCard(1072, 550, 304, 224, 'Acciones', ''),
    ...['Editar estudiante', 'Eliminar estudiante', 'Ver estadísticas'].flatMap((label, index) => [
      frame('', 1096, 598 + index * 56, 256, 42, {
        fill: web.surface2,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 12,
        children: [text(label, 18, 13, { fontSize: 14, fontWeight: '600' })],
      }),
    ]),
  ]);
}

function buildWebGroupModal() {
  const base = buildWebGroupFilled();
  base.id = 'web07';
  base.name = 'WEB-07 Mi Grupo - Modal Add Edit';
  base.x = 0;
  base.y = 2200;
  base.children.push(
    rect(240, 84, 1200, 940, { fill: '#060B18CC' }),
    frame('', 720, 224, 420, 520, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 28,
      effect: softShadow(),
      children: [
        text('Agregar estudiante', 32, 30, { fontSize: 28, fontWeight: '800' }),
        text('Color del avatar', 32, 88, { fontSize: 13, fill: web.muted }),
        ...['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#38BDF8'].flatMap((color, index) => [
          rect(32 + index * 54, 116, 34, 34, { fill: color, cornerRadius: 999 }),
        ]),
        rect(32, 180, 356, 52, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('Nombre completo', 32, 160, { fontSize: 13, fill: web.muted }),
        text('Juan Camilo Pérez', 50, 197, { fontSize: 15 }),
        rect(32, 276, 356, 52, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('Edad (años)', 32, 256, { fontSize: 13, fill: web.muted }),
        text('12', 50, 293, { fontSize: 15 }),
        frame('', 32, 336, 356, 42, {
          fill: '#F59E0B14',
          stroke: { fill: '#F59E0B55', thickness: 1 },
          cornerRadius: 12,
          children: [
            text('⚠', 14, 10, { fontSize: 16, fill: web.warning, fontWeight: '800' }),
            text('Fuera del rango objetivo (7-10), pero permitido.', 42, 12, { fontSize: 12, fill: '#FCD34D', width: 290 }),
          ],
        }),
        text('Límite diario: 30 min', 32, 360, { fontSize: 13, fill: web.muted }),
        rect(32, 392, 356, 12, { fill: web.surface3, cornerRadius: 999 }),
        rect(32, 392, 178, 12, { fill: web.primary, cornerRadius: 999 }),
        frame('', 32, 444, 132, 48, {
          fill: web.surface2,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 14,
          children: [text('Cancelar', 38, 15, { fontSize: 15, fill: web.muted })],
        }),
        frame('', 180, 444, 208, 48, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 14,
          children: [text('Agregar estudiante', 40, 15, { fontSize: 15, fontWeight: '700' })],
        }),
      ],
    }),
  );
  return base;
}

function buildWebDeleteModal() {
  const base = buildWebGroupFilled();
  base.id = 'web08';
  base.name = 'WEB-08 Mi Grupo - Modal Delete';
  base.x = 1500;
  base.y = 2200;
  base.children.push(
    rect(240, 84, 1200, 940, { fill: '#060B18CC' }),
    frame('', 780, 340, 360, 280, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 28,
      effect: softShadow(),
      children: [
        text('⚠️', 154, 28, { fontSize: 46 }),
        text('¿Eliminar a Valeria?', 60, 96, { fontSize: 28, fontWeight: '800' }),
        text('Se elimina del grupo, pero se conservan sus sesiones y logros.', 42, 138, { fontSize: 14, fill: web.muted, width: 276, textAlign: 'center' }),
        frame('', 36, 208, 128, 46, {
          fill: web.surface2,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 14,
          children: [text('Cancelar', 34, 14, { fontSize: 15, fill: web.muted })],
        }),
        frame('', 180, 208, 144, 46, {
          fill: '#7F1D1D',
          stroke: { fill: web.danger, thickness: 1 },
          cornerRadius: 14,
          children: [text('Eliminar', 42, 14, { fontSize: 15, fontWeight: '700' })],
        }),
      ],
    }),
  );
  return base;
}

function buildWebChildStats() {
  return webShell('web09', 'WEB-09 Child Stats', 3000, 2200, () => [
    text('Mi grupo', 288, 112, { fontSize: 14, fill: web.muted }),
    text('Valeria Sánchez', 288, 146, { fontSize: 34, fontWeight: '800' }),
    text('8 años · Límite 30 min · Hoy: 18 min', 288, 188, { fontSize: 14, fill: web.muted }),
    webStatCard(288, 232, 'Precisión', '86%', 'promedio general', web.primary),
    webStatCard(516, 232, 'Sesiones', 24, 'partidas jugadas', web.success),
    webStatCard(744, 232, 'Tiempo total', '148m', 'jugando', web.warning),
    webStatCard(972, 232, 'Estrellas', 32, 'logros ganados', web.warning),
    webCard(288, 394, 544, 274, 'Precisión semanal', ''),
    webCard(856, 394, 520, 274, 'Precisión por habilidad', ''),
    webCard(288, 692, 1088, 250, 'Recomendaciones personalizadas', ''),
    rect(322, 610, 464, 8, { fill: web.surface3, cornerRadius: 999 }),
    rect(322, 564, 72, 54, { fill: web.primary, cornerRadius: 12 }),
    rect(406, 526, 72, 92, { fill: web.primaryLight, cornerRadius: 12 }),
    rect(490, 542, 72, 76, { fill: web.primary, cornerRadius: 12 }),
    rect(574, 506, 72, 112, { fill: web.primaryLight, cornerRadius: 12 }),
    rect(658, 584, 72, 34, { fill: web.primary, cornerRadius: 12 }),
    ...[
      ['Clasificación', 86, web.primary],
      ['Secuencias', 72, web.success],
      ['Lógica', 63, web.warning],
      ['Memoria', 91, web.secondary],
    ].flatMap(([label, score, accent], index) => [
      text(label, 890, 446 + index * 46, { fontSize: 12, fill: web.muted }),
      rect(980, 444 + index * 46, 280, 18, { fill: web.surface3, cornerRadius: 999 }),
      rect(980, 444 + index * 46, score * 2.4, 18, { fill: accent, cornerRadius: 999 }),
      text(`${score}%`, 1276, 446 + index * 46, { fontSize: 12, fill: web.text }),
    ]),
    ...[
      ['🧠', 'Clasificación', 'Trabajar patrones y semejanzas con bloques de color.'],
      ['🏡', 'Actividad fuera de app', 'Practicar secuencias con objetos del hogar.'],
      ['⭐', 'Fortaleza actual', 'Mantener ejercicios de memoria visual.'],
    ].flatMap(([emoji, titleLabel, body], index) => [
      frame('', 320, 750 + index * 58, 1020, 46, {
        fill: web.surface2,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 14,
        children: [
          text(emoji, 18, 10, { fontSize: 18 }),
          text(titleLabel, 56, 10, { fontSize: 13, fontWeight: '700' }),
          text(body, 220, 10, { fontSize: 13, fill: web.muted, width: 760 }),
        ],
      }),
    ]),
  ]);
}

function buildWebGroupStats() {
  return webShell('web10', 'WEB-10 Group Stats', 0, 3300, () => [
    text('Análisis del Grupo', 288, 118, { fontSize: 34, fontWeight: '800' }),
    text('Métricas consolidadas de todos tus estudiantes activos.', 288, 160, { fontSize: 14, fill: web.muted }),
    webStatCard(288, 214, 'Estudiantes', 12, 'totales', web.info),
    webStatCard(516, 214, 'Precisión promedio', '82%', 'global', web.success),
    webStatCard(744, 214, 'Minutos', 642, 'jugados', web.warning),
    webCard(288, 380, 792, 430, 'Precisión promedio por habilidad', ''),
    webCard(1104, 380, 272, 204, 'Top 3 Estudiantes', ''),
    webCard(1104, 606, 272, 204, 'Recomendación Grupal', ''),
    ...['Clasificación', 'Secuencias', 'Memoria', 'Lógica'].flatMap((label, index) => [
      text(label, 324, 442 + index * 78, { fontSize: 12, fill: web.muted }),
      rect(460 + index * 72, 620 - index * 38, 52, 140 + index * 28, { fill: '#8B5CF6', cornerRadius: [10, 10, 0, 0] }),
    ]),
    ...[
      ['1', 'Valeria', '92% precisión', web.warning],
      ['2', 'Tomás', '88% precisión', '#94A3B8'],
      ['3', 'Luna', '84% precisión', '#B45309'],
    ].flatMap(([rank, name, sub, accent], index) => [
      rect(1128, 436 + index * 46, 24, 24, { fill: accent, cornerRadius: 999 }),
      text(rank, 1136, 442 + index * 46, { fontSize: 12, fontWeight: '800' }),
      text(name, 1166, 438 + index * 46, { fontSize: 14, fontWeight: '700' }),
      text(sub, 1166, 458 + index * 46, { fontSize: 11, fill: web.muted }),
    ]),
    text('El grupo responde mejor a clasificación que a secuencias. Reforzar patrones y series con ejercicios cortos.', 1128, 652, { fontSize: 13, fill: web.muted, width: 220 }),
  ]);
}

function buildWebProfile() {
  return webShell('web11', 'WEB-11 Profile', 1500, 3300, () => [
    frame('', 520, 160, 580, 720, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 30,
      effect: softShadow(),
      children: [
        rect(226, 42, 128, 128, { fill: gradient(web.primary, web.secondary), cornerRadius: 999 }),
        text('MC', 264, 82, { fontSize: 48, fontWeight: '800' }),
        text('Mi Perfil', 236, 200, { fontSize: 34, fontWeight: '800' }),
        text('Gestiona tu información personal', 184, 242, { fontSize: 15, fill: web.muted }),
        text('Correo electrónico', 60, 314, { fontSize: 13, fill: web.muted }),
        rect(60, 338, 460, 54, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('camilo@logickids.edu.co', 78, 356, { fontSize: 15, fill: web.subtle }),
        text('El correo no se puede cambiar.', 60, 400, { fontSize: 12, fill: web.subtle }),
        text('Nombre completo', 60, 448, { fontSize: 13, fill: web.muted }),
        rect(60, 472, 460, 54, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('Camilo Quijano', 78, 490, { fontSize: 15 }),
        text('Institución educativa', 60, 552, { fontSize: 13, fill: web.muted }),
        rect(60, 576, 460, 54, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('Universidad del Cauca', 78, 594, { fontSize: 15 }),
        frame('', 60, 662, 460, 56, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 16,
          children: [text('Guardar Cambios', 170, 18, { fontSize: 16, fontWeight: '700' })],
        }),
      ],
    }),
  ]);
}

function mobileFrame(id, name, x, y, children) {
  return frame(name, x, y, 390, 844, {
    id,
    fill: gradient(kids.bgA, kids.bgB),
    children: [rect(0, 0, 390, 844, { fill: gradient(kids.bgA, kids.bgB) }), ...children],
  });
}

function kidsGlassPanel(x, y, width, height) {
  return frame('', x, y, width, height, {
    fill: kids.glass,
    stroke: { fill: kids.border, thickness: 1 },
    cornerRadius: 28,
    effect: softShadow('#00000033'),
  });
}

function buildMobileCodeEntry(id, name, x, codeFilled) {
  const panel = kidsGlassPanel(28, 260, 334, 350);
  panel.children.push(
    ...Array.from({ length: 6 }, (_, index) => {
      const filled = codeFilled ? ['A', 'B', 'C', '1', '2', '3'][index] : '';
      return [
        rect(26 + index * 48, 62, 40, 64, { fill: '#00000033', stroke: { fill: filled ? kids.accent : kids.border, thickness: 2 }, cornerRadius: 14 }),
        text(filled || ' ', 39 + index * 48, 78, { fontSize: 28, fontFamily: 'Nunito', fontWeight: '900', fill: kids.white }),
      ];
    }).flat(),
    frame('', 50, 182, 234, 58, {
      fill: codeFilled ? gradient(kids.accent, '#7C3AED') : '#FFFFFF22',
      stroke: { fill: codeFilled ? '#FFFFFF00' : kids.border, thickness: 1 },
      cornerRadius: 999,
      children: [text('¡A jugar!', 78, 18, { fontSize: 22, fontFamily: 'Nunito', fontWeight: '900' })],
    }),
    frame('', 86, 268, 162, 42, {
      fill: '#FFFFFF16',
      stroke: { fill: kids.border, thickness: 1 },
      cornerRadius: 999,
      children: [text('Volver a inicio', 38, 13, { fontSize: 14, fontFamily: 'Nunito', fontWeight: '700' })],
    }),
  );

  return mobileFrame(id, name, x, 0, [
    rect(155, 88, 80, 80, { fill: kids.accent, cornerRadius: 24, effect: softShadow('#8B5CF680') }),
    text('🎮', 180, 110, { fontSize: 32 }),
    text('¡Hola!', 118, 196, { fontSize: 46, fontFamily: 'Nunito', fontWeight: '900' }),
    text('Ingresa tu clave secreta para jugar', 56, 244, { fontSize: 18, fontFamily: 'Nunito', fontWeight: '700', width: 280, textAlign: 'center' }),
    panel,
  ]);
}

function buildMobileDashboard() {
  return mobileFrame('mob03', 'MOB-03 Kids Dashboard', 900, 0, [
    frame('', 18, 24, 106, 42, {
      fill: '#FFFFFF1A',
      stroke: { fill: kids.border, thickness: 1 },
      cornerRadius: 999,
      children: [text('Salir', 42, 13, { fontSize: 15, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    frame('', 220, 24, 72, 42, {
      fill: '#F59E0B',
      cornerRadius: 999,
      children: [text('12 ⭐', 16, 13, { fontSize: 15, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    frame('', 302, 24, 70, 42, {
      fill: '#FFFFFF1A',
      stroke: { fill: kids.border, thickness: 1 },
      cornerRadius: 999,
      children: [text('Perfil', 16, 13, { fontSize: 15, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    rect(95, 134, 200, 200, { fill: '#F59E0B', cornerRadius: 999, stroke: { fill: '#FFFFFFCC', thickness: 6 }, effect: softShadow('#00000066') }),
    text('V', 168, 180, { fontSize: 92, fontFamily: 'Nunito', fontWeight: '900' }),
    text('¡Hola, Valeria!', 68, 380, { fontSize: 34, fontFamily: 'Nunito', fontWeight: '900', width: 260, textAlign: 'center' }),
    frame('', 52, 496, 286, 92, {
      fill: gradient('#38BDF8', '#0284C7'),
      stroke: { fill: '#FFFFFF', thickness: 5 },
      cornerRadius: 999,
      effect: softShadow('#0369A180'),
      children: [
        text('▶', 64, 26, { fontSize: 26, fontFamily: 'Nunito', fontWeight: '900' }),
        text('¡JUGAR!', 112, 28, { fontSize: 34, fontFamily: 'Nunito', fontWeight: '900' }),
      ],
    }),
  ]);
}

function buildMobileDashboardExit() {
  const base = buildMobileDashboard();
  base.id = 'mob04';
  base.name = 'MOB-04 Kids Dashboard - Exit Modal';
  base.x = 1350;
  base.children.push(
    rect(0, 0, 390, 844, { fill: '#00000099' }),
    frame('', 35, 272, 320, 246, {
      fill: kids.glassStrong,
      stroke: { fill: kids.border, thickness: 1 },
      cornerRadius: 28,
      effect: softShadow('#00000055'),
      children: [
        text('😢', 142, 26, { fontSize: 46 }),
        text('¿Ya te vas?', 76, 96, { fontSize: 34, fontFamily: 'Nunito', fontWeight: '900' }),
        text('Tus estrellas te estarán esperando.', 54, 142, { fontSize: 16, fontFamily: 'Nunito', fontWeight: '700', width: 212, textAlign: 'center' }),
        frame('', 26, 190, 120, 42, {
          fill: '#FFFFFF22',
          stroke: { fill: kids.border, thickness: 1 },
          cornerRadius: 999,
          children: [text('Me quedo', 28, 13, { fontSize: 15, fontFamily: 'Nunito', fontWeight: '800' })],
        }),
        frame('', 170, 190, 124, 42, {
          fill: kids.danger,
          cornerRadius: 999,
          children: [text('Sí, salir', 32, 13, { fontSize: 15, fontFamily: 'Nunito', fontWeight: '800' })],
        }),
      ],
    }),
  );
  return base;
}

function buildMobileAchievements() {
  const badges = [
    ['🏆', true], ['🔥', true], ['⚡', true],
    ['🗺️', false], ['🧠', false], ['👑', false],
  ];

  return mobileFrame('mob05', 'MOB-05 Achievements', 0, 900, [
    frame('', 18, 24, 90, 40, {
      fill: '#FFFFFF1A',
      stroke: { fill: kids.border, thickness: 1 },
      cornerRadius: 999,
      children: [text('Volver', 22, 12, { fontSize: 14, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    frame('', 226, 24, 146, 40, {
      fill: kids.alert,
      cornerRadius: 999,
      children: [text('Mis Logros', 34, 12, { fontSize: 14, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    text('¡Mira lo que has ganado! 🌟', 38, 112, { fontSize: 34, fontFamily: 'Nunito', fontWeight: '900', width: 310, textAlign: 'center' }),
    ...badges.flatMap(([emoji, unlocked], index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const sx = 52 + col * 158;
      const sy = 244 + row * 174;
      return [
        rect(sx, sy, 128, 128, {
          fill: unlocked ? '#FFFFFF26' : '#00000033',
          stroke: { fill: unlocked ? '#FFFFFF66' : '#FFFFFF22', thickness: 2 },
          cornerRadius: 24,
        }),
        text(emoji, sx + 38, sy + 28, { fontSize: 46 }),
        ...(unlocked ? [] : [text('🔒', sx + 46, sy + 40, { fontSize: 32 })]),
        text(unlocked ? 'Desbloqueado' : 'Bloqueado', sx + 14, sy + 138, { fontSize: 14, fontFamily: 'Nunito', fontWeight: unlocked ? '800' : '700', width: 100, textAlign: 'center', fill: unlocked ? kids.white : '#D1D5DB' }),
      ];
    }),
  ]);
}

function buildMobileProfile() {
  const palette = ['#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#38BDF8', '#84CC16'];
  return mobileFrame('mob06', 'MOB-06 Kids Profile', 450, 900, [
    frame('', 18, 24, 90, 40, {
      fill: '#FFFFFF1A',
      stroke: { fill: kids.border, thickness: 1 },
      cornerRadius: 999,
      children: [text('Volver', 22, 12, { fontSize: 14, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    frame('', 234, 24, 138, 40, {
      fill: kids.alert,
      cornerRadius: 999,
      children: [text('Mi Avatar', 34, 12, { fontSize: 14, fontFamily: 'Nunito', fontWeight: '800' })],
    }),
    rect(125, 116, 140, 140, { fill: '#8B5CF6', cornerRadius: 999, stroke: { fill: '#FFFFFFCC', thickness: 6 }, effect: softShadow('#FFFFFF55') }),
    text('V', 175, 156, { fontSize: 64, fontFamily: 'Nunito', fontWeight: '900' }),
    text('Elige tu color favorito', 54, 292, { fontSize: 32, fontFamily: 'Nunito', fontWeight: '900', width: 282, textAlign: 'center' }),
    kidsGlassPanel(28, 360, 334, 220),
    ...palette.flatMap((color, index) => {
      const col = index % 4;
      const row = Math.floor(index / 4);
      const sx = 62 + col * 72;
      const sy = 404 + row * 72;
      const selected = color === '#8B5CF6';
      return [
        rect(sx, sy, 50, 50, { fill: color, cornerRadius: 999, stroke: { fill: selected ? '#FFFFFF' : '#FFFFFF00', thickness: selected ? 4 : 0 } }),
        ...(selected ? [text('✓', sx + 16, sy + 10, { fontSize: 24, fontFamily: 'Nunito', fontWeight: '900' })] : []),
      ];
    }),
    frame('', 58, 626, 274, 58, {
      fill: gradient(kids.accent, '#7C3AED'),
      cornerRadius: 999,
      children: [text('Guardar Color', 84, 18, { fontSize: 22, fontFamily: 'Nunito', fontWeight: '900' })],
    }),
  ]);
}

function portalMobileShell(id, name, x, y, titleText, subtitleText, contentBuilder, options = {}) {
  const children = [
    rect(0, 0, 390, 844, { fill: web.bg }),
    rect(0, 0, 390, 74, { fill: '#09111F', stroke: { fill: web.border, thickness: { bottom: 1 } } }),
    text('LogicKids', 22, 24, { fontSize: 24, fontWeight: '800' }),
    ...(titleText ? [text(titleText, options.headerX || 22, options.titleY || 98, {
      fontSize: options.titleSize || 28,
      fontWeight: '800',
      ...(options.headerWidth ? { width: options.headerWidth, textAlign: options.headerAlign || 'left' } : {}),
    })] : []),
    ...(subtitleText ? [text(subtitleText, options.subtitleX || 22, options.subtitleY || 134, {
      fontSize: 13,
      fill: web.muted,
      width: options.subtitleWidth || 320,
      ...(options.subtitleAlign ? { textAlign: options.subtitleAlign } : {}),
    })] : []),
    ...contentBuilder(),
  ];

  return frame(name, x, y, 390, 844, { id, fill: web.bg, children });
}

function portalMobileCard(x, y, width, height, title, subtitle) {
  return frame('', x, y, width, height, {
    fill: web.surface,
    stroke: { fill: web.border, thickness: 1 },
    cornerRadius: 20,
    effect: softShadow(),
    children: [
      text(title, 18, 18, { fontSize: 18, fontWeight: '700' }),
      ...(subtitle ? [text(subtitle, 18, 42, { fontSize: 12, fill: web.muted, width: width - 36 })] : []),
    ],
  });
}

function buildPortalMobileLanding() {
  const children = [
    rect(22, 92, 346, 274, { fill: gradient('#6366F118', '#A78BFA08'), cornerRadius: 28 }),
    text('Aprende lógica jugando', 34, 126, { fontSize: 38, fontWeight: '800', width: 280 }),
    text('Versión móvil del portal tutor, conservando la misma dirección visual.', 34, 220, { fontSize: 15, fill: web.muted, width: 270 }),
    frame('', 34, 284, 150, 54, {
      fill: '#8B5CF6',
      cornerRadius: 16,
      children: [text('Ingreso jóvenes', 24, 17, { fontSize: 15, fontWeight: '700' })],
    }),
    frame('', 198, 284, 146, 54, {
      fill: web.surface2,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 16,
      children: [text('Soy tutor', 34, 17, { fontSize: 15, fontWeight: '700' })],
    }),
    portalMobileCard(22, 392, 346, 124, 'Impacto rápido', 'Resumen de la hero stats'),
    text('7-10 años', 42, 442, { fontSize: 28, fontWeight: '800', fill: web.primaryLight }),
    text('6 habilidades', 178, 442, { fontSize: 28, fontWeight: '800', fill: web.success }),
    text('100% personalizado', 42, 476, { fontSize: 16, fontWeight: '700', fill: web.secondary }),
    text('Todo lo que necesitas', 22, 556, { fontSize: 24, fontWeight: '800' }),
  ];

  ['Pensamiento computacional', 'Estadísticas', 'Gestión de grupos', 'Control parental'].forEach((label, index) => {
    children.push(
      frame('', 22, 600 + index * 54, 346, 42, {
        fill: web.surface,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 14,
        children: [text(label, 16, 12, { fontSize: 13, fontWeight: '600' })],
      }),
    );
  });

  return portalMobileShell('wpm01', 'WPM-01 Landing Mobile', 0, 4500, '', '', () => children);
}

function buildPortalMobileLogin() {
  return portalMobileShell('wpm02', 'WPM-02 Login Mobile', 450, 4500, '', '', () => [
    frame('', 22, 184, 346, 430, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 24,
      effect: softShadow(),
      children: [
        rect(113, 24, 120, 42, { fill: gradient(web.primary, web.secondary), cornerRadius: 14 }),
        text('LogicKids', 136, 36, { fontSize: 18, fontWeight: '800' }),
        text('Iniciar sesión', 73, 94, { fontSize: 28, fontWeight: '800', width: 200, textAlign: 'center' }),
        text('Regresa al panel del tutor y revisa el progreso.', 38, 130, { fontSize: 12, fill: web.muted, width: 270, textAlign: 'center' }),
        text('Correo electrónico', 22, 186, { fontSize: 12, fill: web.muted }),
        rect(22, 208, 302, 50, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('tu@correo.com', 38, 226, { fontSize: 14 }),
        text('Contraseña', 22, 284, { fontSize: 12, fill: web.muted }),
        rect(22, 306, 302, 50, { fill: web.surface2, stroke: { fill: web.danger, thickness: 1 }, cornerRadius: 14 }),
        text('••••••••', 38, 324, { fontSize: 14 }),
        text('Error: correo o contraseña inválidos', 22, 366, { fontSize: 11, fill: '#FCA5A5' }),
        frame('', 22, 396, 302, 52, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 16,
          children: [text('Continuar', 112, 17, { fontSize: 15, fontWeight: '700' })],
        }),
      ],
    }),
  ]);
}

function buildPortalMobileRegister() {
  return portalMobileShell('wpm03', 'WPM-03 Register Mobile', 900, 4500, '', '', () => [
    frame('', 22, 184, 346, 566, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 24,
      effect: softShadow(),
      children: [
        text('Crea tu cuenta', 76, 24, { fontSize: 28, fontWeight: '800', width: 194, textAlign: 'center' }),
        text('Registro para tutores o familias.', 54, 60, { fontSize: 12, fill: web.muted, width: 238, textAlign: 'center' }),
        frame('', 22, 100, 140, 72, {
          fill: '#6366F11A',
          stroke: { fill: web.primary, thickness: 1 },
          cornerRadius: 16,
          children: [text('Tutor / Docente', 16, 20, { fontSize: 14, fontWeight: '700' }), text('Gestiono un salón', 16, 42, { fontSize: 11, fill: web.muted })],
        }),
        frame('', 184, 100, 140, 72, {
          fill: web.surface2,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 16,
          children: [text('Padre / Madre', 16, 20, { fontSize: 14, fontWeight: '700' }), text('Acompaño a mi hijo', 16, 42, { fontSize: 11, fill: web.muted })],
        }),
        frame('', 22, 188, 302, 346, {
          fill: '#10192D',
          stroke: { fill: '#22314F', thickness: 1 },
          cornerRadius: 18,
          children: [
        ...[
          ['Nombre completo', 'María García López'],
          ['Correo electrónico', 'maria@colegio.edu.co'],
          ['Contraseña', 'Mínimo 6 caracteres'],
          ['Institución', 'Colegio Innovar del Cauca'],
        ].flatMap(([label, value], index) => [
          text(label, 18, 18 + index * 80, { fontSize: 12, fill: web.muted }),
          rect(18, 40 + index * 80, 266, 48, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
          text(value, 34, 57 + index * 80, { fontSize: 13 }),
        ]),
          ],
        }),
        frame('', 22, 506, 302, 52, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 16,
          children: [text('Crear cuenta', 102, 17, { fontSize: 15, fontWeight: '700' })],
        }),
        text('Al registrarte aceptas los términos de uso.', 52, 578, { fontSize: 11, fill: web.subtle, width: 240, textAlign: 'center' }),
      ],
    }),
  ]);
}

function buildPortalMobileDashboard() {
  return portalMobileShell('wpm04', 'WPM-04 Dashboard Mobile', 1350, 4500, 'Buenas tardes, Camilo', 'Resumen del tutor en una columna.', () => [
    portalMobileCard(22, 184, 166, 108, 'Estudiantes', '12 en tu grupo'),
    portalMobileCard(202, 184, 166, 108, 'Precisión', '82% promedio'),
    portalMobileCard(22, 306, 346, 250, 'Mi grupo', 'Acceso rápido a los estudiantes'),
    ...['Valeria', 'Tomás', 'Luna'].flatMap((name, index) => [
      rect(40, 360 + index * 54, 310, 40, { fill: web.surface2, cornerRadius: 12 }),
      rect(52, 368 + index * 54, 24, 24, { fill: [web.primary, web.success, web.warning][index], cornerRadius: 999 }),
      text(name, 92, 372 + index * 54, { fontSize: 14, fontWeight: '700' }),
      text('Ver', 320, 372 + index * 54, { fontSize: 12, fill: web.primaryLight }),
    ]),
    portalMobileCard(22, 576, 346, 196, 'Acciones rápidas', ''),
    ...['Agregar niño', 'Ver estadísticas', 'Ir a perfil'].flatMap((label, index) => [
      frame('', 40, 620 + index * 44, 310, 34, {
        fill: web.surface2,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 12,
        children: [text(label, 16, 9, { fontSize: 13, fontWeight: '600' })],
      }),
    ]),
  ]);
}

function buildPortalMobileGroup() {
  return portalMobileShell('wpm05', 'WPM-05 MyGroup Mobile', 1800, 4500, 'Mi grupo', 'Gestiona estudiantes y sus códigos desde teléfono.', () => [
    frame('', 22, 184, 170, 46, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 14,
      children: [text('Buscar...', 16, 14, { fontSize: 13, fill: web.subtle })],
    }),
    frame('', 206, 184, 162, 46, {
      fill: gradient(web.primary, '#4F46E5'),
      cornerRadius: 14,
      children: [text('Agregar', 56, 14, { fontSize: 14, fontWeight: '700' })],
    }),
    ...['Valeria Sánchez', 'Tomás Muñoz'].flatMap((name, index) => [
      frame('', 22, 254 + index * 194, 346, 176, {
        fill: web.surface,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 20,
        children: [
          rect(18, 18, 38, 38, { fill: [web.primary, web.success][index], cornerRadius: 999 }),
          text(name, 72, 22, { fontSize: 16, fontWeight: '700' }),
          text('8 años · límite 30 min', 72, 46, { fontSize: 12, fill: web.muted }),
          text('Código de acceso', 18, 82, { fontSize: 11, fill: web.muted }),
          rect(18, 102, 310, 40, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 12 }),
          text('••••••', 32, 114, { fontSize: 15, fontWeight: '700', fill: web.primaryLight }),
          frame('', 18, 148, 310, 22, {
            fill: '#F59E0B14',
            stroke: { fill: '#F59E0B55', thickness: 1 },
            cornerRadius: 10,
            children: [text('Edad fuera de 7-10: mostrar advertencia si aplica.', 10, 5, { fontSize: 10, fill: '#FCD34D', width: 286 })],
          }),
        ],
      }),
    ]),
  ]);
}

function buildPortalMobileStats() {
  return portalMobileShell('wpm06', 'WPM-06 ChildStats Mobile', 2250, 4500, 'Valeria Sánchez', '8 años · límite 30 min · hoy 18 min.', () => [
    portalMobileCard(22, 184, 166, 98, 'Precisión', '86%'),
    portalMobileCard(202, 184, 166, 98, 'Sesiones', '24'),
    portalMobileCard(22, 300, 346, 206, 'Precisión semanal', 'Evolución resumida'),
    rect(42, 448, 40, 18, { fill: web.surface3, cornerRadius: 8 }),
    rect(42, 418, 40, 48, { fill: web.primary, cornerRadius: 8 }),
    rect(94, 448, 40, 18, { fill: web.surface3, cornerRadius: 8 }),
    rect(94, 392, 40, 74, { fill: web.primaryLight, cornerRadius: 8 }),
    rect(146, 448, 40, 18, { fill: web.surface3, cornerRadius: 8 }),
    rect(146, 410, 40, 56, { fill: web.primary, cornerRadius: 8 }),
    rect(198, 448, 40, 18, { fill: web.surface3, cornerRadius: 8 }),
    rect(198, 382, 40, 84, { fill: web.primaryLight, cornerRadius: 8 }),
    rect(250, 448, 40, 18, { fill: web.surface3, cornerRadius: 8 }),
    rect(250, 426, 40, 40, { fill: web.primary, cornerRadius: 8 }),
    text('S1', 54, 474, { fontSize: 10, fill: web.muted }),
    text('S2', 106, 474, { fontSize: 10, fill: web.muted }),
    text('S3', 158, 474, { fontSize: 10, fill: web.muted }),
    text('S4', 210, 474, { fontSize: 10, fill: web.muted }),
    text('S5', 262, 474, { fontSize: 10, fill: web.muted }),
    portalMobileCard(22, 526, 346, 252, 'Recomendaciones', 'Acciones útiles para tutor y hogar'),
    ...[
      'Trabajar patrones y semejanzas.',
      'Practicar secuencias en casa.',
      'Mantener ejercicios de memoria visual.',
    ].flatMap((line, index) => [
      frame('', 40, 578 + index * 58, 310, 44, {
        fill: web.surface2,
        stroke: { fill: web.border, thickness: 1 },
        cornerRadius: 12,
        children: [
          text(['🧠', '🏡', '⭐'][index], 12, 11, { fontSize: 16 }),
          text(line, 40, 14, { fontSize: 12, fill: web.muted, width: 246 }),
        ],
      }),
    ]),
  ]);
}

function buildPortalMobileGroupStats() {
  return portalMobileShell('wpm07', 'WPM-07 GroupStats Mobile', 2700, 4500, 'Análisis del grupo', 'Métricas del tutor apiladas para lectura rápida.', () => [
    portalMobileCard(22, 184, 166, 98, 'Estudiantes', '12'),
    portalMobileCard(202, 184, 166, 98, 'Promedio', '82%'),
    portalMobileCard(22, 300, 346, 238, 'Habilidades del grupo', 'Comparación resumida'),
    ...['Clasificación', 'Secuencias', 'Memoria'].flatMap((label, index) => [
      text(label, 40, 356 + index * 58, { fontSize: 12, fill: web.muted }),
      rect(40, 380 + index * 58, 276, 12, { fill: web.surface3, cornerRadius: 999 }),
      rect(40, 380 + index * 58, [214, 168, 236][index], 12, { fill: '#8B5CF6', cornerRadius: 999 }),
      text([ '78%', '61%', '86%' ][index], 326, 378 + index * 58, { fontSize: 11, fill: web.text }),
    ]),
    portalMobileCard(22, 558, 346, 154, 'Top 3', 'Mejor desempeño del grupo'),
    ...['Valeria', 'Tomás', 'Luna'].flatMap((name, index) => [
      rect(40, 596 + index * 34, 22, 22, { fill: [web.warning, '#94A3B8', '#B45309'][index], cornerRadius: 999 }),
      text(String(index + 1), 48, 601 + index * 34, { fontSize: 10, fontWeight: '800' }),
      text(name, 76, 600 + index * 34, { fontSize: 14, fontWeight: '700' }),
      text(['92%', '88%', '84%'][index], 300, 600 + index * 34, { fontSize: 13, fill: web.muted }),
    ]),
    frame('', 22, 730, 346, 72, {
      fill: '#6366F114',
      stroke: { fill: '#6366F144', thickness: 1 },
      cornerRadius: 16,
      children: [
        text('Recomendación', 18, 16, { fontSize: 12, fontWeight: '700', fill: web.primaryLight }),
        text('Reforzar secuencias y series con ejercicios más cortos.', 18, 36, { fontSize: 12, fill: web.muted, width: 286 }),
      ],
    }),
  ]);
}

function buildPortalMobileProfile() {
  return portalMobileShell('wpm08', 'WPM-08 Profile Mobile', 3150, 4500, 'Mi perfil', 'Gestiona tu información personal.', () => [
    rect(131, 184, 128, 128, { fill: gradient(web.primary, web.secondary), cornerRadius: 999 }),
    text('MC', 172, 224, { fontSize: 42, fontWeight: '800' }),
    ...[
      ['Correo electrónico', 'correo@institucion.edu'],
      ['Nombre completo', 'Nombre del tutor'],
      ['Institución educativa', 'Institución educativa'],
    ].flatMap(([label, value], index) => [
      text(label, 22, 352 + index * 92, { fontSize: 12, fill: web.muted }),
      rect(22, 374 + index * 92, 346, 50, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
      text(value, 38, 392 + index * 92, { fontSize: 14, fill: index === 0 ? web.subtle : web.text }),
    ]),
    frame('', 22, 662, 346, 52, {
      fill: gradient(web.primary, '#4F46E5'),
      cornerRadius: 16,
      children: [text('Guardar cambios', 108, 17, { fontSize: 15, fontWeight: '700' })],
    }),
  ]);
}

function buildPortalMobileGroupEmpty() {
  return portalMobileShell('wpm09', 'WPM-09 MyGroup Empty Mobile', 3600, 4500, 'Mi grupo', 'Empieza agregando tu primer estudiante.', () => [
    frame('', 22, 184, 170, 46, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 14,
      children: [text('Buscar...', 16, 14, { fontSize: 13, fill: web.subtle })],
    }),
    frame('', 206, 184, 162, 46, {
      fill: gradient(web.primary, '#4F46E5'),
      cornerRadius: 14,
      children: [text('Agregar', 56, 14, { fontSize: 14, fontWeight: '700' })],
    }),
    frame('', 22, 254, 346, 300, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 22,
      effect: softShadow(),
      children: [
        text('👨‍🎓', 144, 38, { fontSize: 52 }),
        text('Tu grupo está', 88, 112, { fontSize: 26, fontWeight: '800', width: 170, textAlign: 'center' }),
        text('vacío', 126, 144, { fontSize: 26, fontWeight: '800', width: 94, textAlign: 'center' }),
        text('Agrega tu primer estudiante y genera su código de acceso.', 52, 192, { fontSize: 12, fill: web.muted, width: 242, textAlign: 'center' }),
        frame('', 52, 236, 242, 52, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 16,
          children: [text('Agregar primer estudiante', 48, 17, { fontSize: 15, fontWeight: '700' })],
        }),
      ],
    }),
  ]);
}

function buildPortalMobileGroupModal() {
  const base = buildPortalMobileGroup();
  base.id = 'wpm10';
  base.name = 'WPM-10 MyGroup Modal Add Edit Mobile';
  base.x = 4050;
  base.y = 4500;
  base.children.push(
    rect(0, 0, 390, 844, { fill: '#060B18B8' }),
    frame('', 22, 246, 346, 420, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 24,
      effect: softShadow(),
      children: [
        text('Agregar estudiante', 30, 28, { fontSize: 24, fontWeight: '800' }),
        text('Color del avatar', 30, 74, { fontSize: 12, fill: web.muted }),
        ...['#6366F1', '#10B981', '#F59E0B', '#EC4899', '#38BDF8'].flatMap((color, index) => [
          rect(30 + index * 42, 96, 26, 26, { fill: color, cornerRadius: 999 }),
        ]),
        text('Nombre completo', 30, 140, { fontSize: 12, fill: web.muted }),
        rect(30, 162, 286, 46, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('Nombre del estudiante', 46, 178, { fontSize: 13 }),
        text('Edad (años)', 30, 224, { fontSize: 12, fill: web.muted }),
        rect(30, 246, 286, 46, { fill: web.surface2, stroke: { fill: web.border, thickness: 1 }, cornerRadius: 14 }),
        text('12', 46, 262, { fontSize: 13 }),
        frame('', 30, 302, 286, 34, {
          fill: '#F59E0B14',
          stroke: { fill: '#F59E0B55', thickness: 1 },
          cornerRadius: 12,
          children: [text('Fuera de 7-10, pero permitido.', 14, 10, { fontSize: 11, fill: '#FCD34D', width: 220 })],
        }),
        text('Límite diario: 30 min', 30, 352, { fontSize: 12, fill: web.muted }),
        rect(30, 374, 286, 10, { fill: web.surface3, cornerRadius: 999 }),
        rect(30, 374, 143, 10, { fill: web.primary, cornerRadius: 999 }),
        frame('', 30, 394, 110, 42, {
          fill: web.surface2,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 14,
          children: [text('Cancelar', 28, 13, { fontSize: 13, fill: web.muted })],
        }),
        frame('', 154, 394, 162, 42, {
          fill: gradient(web.primary, '#4F46E5'),
          cornerRadius: 14,
          children: [text('Guardar', 56, 13, { fontSize: 13, fontWeight: '700' })],
        }),
      ],
    }),
  );
  return base;
}

function buildPortalMobileGroupDelete() {
  const base = buildPortalMobileGroup();
  base.id = 'wpm11';
  base.name = 'WPM-11 MyGroup Modal Delete Mobile';
  base.x = 4500;
  base.y = 4500;
  base.children.push(
    rect(0, 0, 390, 844, { fill: '#060B18B8' }),
    frame('', 32, 304, 326, 220, {
      fill: web.surface,
      stroke: { fill: web.border, thickness: 1 },
      cornerRadius: 24,
      effect: softShadow(),
      children: [
        text('⚠️', 142, 22, { fontSize: 38 }),
        text('¿Eliminar a', 102, 78, { fontSize: 24, fontWeight: '800', width: 120, textAlign: 'center' }),
        text('Valeria?', 108, 108, { fontSize: 24, fontWeight: '800', width: 108, textAlign: 'center' }),
        text('Se conserva el historial, pero ya no aparecerá en tu grupo.', 42, 146, { fontSize: 12, fill: web.muted, width: 234, textAlign: 'center' }),
        frame('', 26, 168, 124, 42, {
          fill: web.surface2,
          stroke: { fill: web.border, thickness: 1 },
          cornerRadius: 14,
          children: [text('Cancelar', 34, 13, { fontSize: 13, fill: web.muted })],
        }),
        frame('', 176, 168, 124, 42, {
          fill: '#7F1D1D',
          stroke: { fill: web.danger, thickness: 1 },
          cornerRadius: 14,
          children: [text('Eliminar', 36, 13, { fontSize: 13, fontWeight: '700' })],
        }),
      ],
    }),
  );
  return base;
}

function writePenFile(targetPath, children) {
  const document = {
    version: '2.10',
    children,
  };

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, JSON.stringify(document, null, 2));
}

function main() {
  idCounter = 0;
  const webChildren = [
    buildWebLanding(),
    buildWebLogin(),
    buildWebRegister(),
    buildWebDashboard(),
    buildWebGroupEmpty(),
    buildWebGroupFilled(),
    buildWebGroupModal(),
    buildWebDeleteModal(),
    buildWebChildStats(),
    buildWebGroupStats(),
    buildWebProfile(),
  ];

  idCounter = 5000;
  const mobileChildren = [
    buildMobileCodeEntry('mob01', 'MOB-01 Code Entry - Empty', 0, false),
    buildMobileCodeEntry('mob02', 'MOB-02 Code Entry - Complete', 450, true),
    buildMobileDashboard(),
    buildMobileDashboardExit(),
    buildMobileAchievements(),
    buildMobileProfile(),
    buildPortalMobileLanding(),
    buildPortalMobileLogin(),
    buildPortalMobileRegister(),
    buildPortalMobileDashboard(),
    buildPortalMobileGroup(),
    buildPortalMobileStats(),
    buildPortalMobileGroupStats(),
    buildPortalMobileProfile(),
    buildPortalMobileGroupEmpty(),
    buildPortalMobileGroupModal(),
    buildPortalMobileGroupDelete(),
  ];

  writePenFile(path.join(pencilDir, 'logickids-web.pen'), webChildren);
  writePenFile(path.join(pencilDir, 'logickids-mobile.pen'), mobileChildren);

  console.log('Pencil boards regenerated successfully.');
}

main();
