import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface ProtectedRouteProps {
    requiredResource?: string;
}

export function ProtectedRoute({ requiredResource }: ProtectedRouteProps) {
    const { isAuthenticated, securityProxy } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requiredResource && securityProxy) {
        if (!securityProxy.canAccess(requiredResource)) {
            // Redirect to unauthorized or home
            return <div className="text-center p-4">
                <h1 className="text-3xl text-danger">Acceso Denegado</h1>
                <p className="text-muted">No tienes permisos para ver esta sección.</p>
            </div>;
        }
    }

    return <Outlet />;
}
