import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, User } from 'lucide-react';

export function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role: 'admin' | 'seller') => {
        login(role);
        navigate('/');
    };

    return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-body)' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                <div style={{ marginBottom: 'var(--spacing-6)' }}>
                    <h1 className="text-3xl" style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>TechSolutions</h1>
                    <p className="text-muted">Plataforma de Gestión</p>
                </div>

                <p style={{ marginBottom: 'var(--spacing-6)' }}>Selecciona tu rol para ingresar:</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                    <button onClick={() => handleLogin('admin')} className="btn btn-primary" style={{ padding: '1rem' }}>
                        <Shield size={20} style={{ marginRight: '0.5rem' }} />
                        Ingresar como Administrador
                    </button>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        Acceso total: Finanzas, Inventario, Configuraciones.
                    </div>

                    <div style={{ margin: 'var(--spacing-2) 0', borderTop: '1px solid var(--border-light)' }}></div>

                    <button onClick={() => handleLogin('seller')} className="btn btn-accent" style={{ padding: '1rem' }}>
                        <User size={20} style={{ marginRight: '0.5rem' }} />
                        Ingresar como Vendedor
                    </button>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        Limitado: Catálogo, Ventas. Sin acceso a reportes sensibles.
                    </div>
                </div>
            </div>
        </div>
    );
}
