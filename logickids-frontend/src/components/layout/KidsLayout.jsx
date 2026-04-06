import { Outlet, Navigate } from 'react-router-dom';
import { useKids } from '../../context/KidsContext';
import '../../styles/kids.css'; // Importamos el CSS scopeado de niños

export default function KidsLayout() {
  const { isAuthenticated, isLoading } = useKids();

  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/jugar" replace />;

  return (
    <div className="kids-theme">
      <Outlet />
    </div>
  );
}
