@echo off
echo Iniciando servidores Unificados de LogicKids...

echo Iniciando Backend (Puerto 3001)...
start "LogicKids Backend" cmd /k "cd logickids-backend && npm run dev"

echo Iniciando Plataforma Unificada (Tutor + Ninos) (Puerto 5173)...
start "LogicKids App Unificada" cmd /k "cd logickids-frontend && npm run dev"

echo ¡Todo listo! Cierra cualquier otra ventana negra vieja que tengas abierta.
exit
