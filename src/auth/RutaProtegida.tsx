import { Navigate, Outlet} from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function RutaProtegida() {
    const { user, rol, cargando } = useAuth();
    if (cargando) return <p className='p-6'>Cargando...</p>
    if (!user || !rol) return <Navigate to="/login" replace />;
    
    return <Outlet />;
}