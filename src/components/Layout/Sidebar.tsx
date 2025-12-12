import { LayoutDashboard, ShoppingBag, ShoppingCart, LogOut, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function Sidebar() {
    const { user, logout, securityProxy } = useAuth();

    return (
        <aside style={{
            width: '260px',
            backgroundColor: 'var(--bg-card)',
            borderRight: '1px solid var(--border-light)',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            left: 0,
            top: 0
        }}>
            <div style={{ padding: 'var(--spacing-6) var(--spacing-4)', borderBottom: '1px solid var(--border-light)' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-primary)' }}>TechSolutions</h1>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Panel Empresarial</p>
                {user && (
                    <div style={{ marginTop: '0.5rem', padding: '0.5rem', backgroundColor: 'var(--bg-body)', borderRadius: 'var(--radius-sm)' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--color-info)' }}>{user.role.toUpperCase()}</p>
                    </div>
                )}
            </div>

            <nav style={{ flex: 1, padding: 'var(--spacing-4)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                    {/* Admin Only Link */}
                    {securityProxy?.canAccess('dashboard-financials') && (
                        <>
                            <NavLink to="/" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', color: 'inherit', background: 'transparent' }}>
                                {({ isActive }) => (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: isActive ? 'var(--color-accent)' : 'var(--text-muted)', fontWeight: isActive ? 600 : 500 }}>
                                        <LayoutDashboard size={20} />
                                        <span>Dashboard</span>
                                    </div>
                                )}
                            </NavLink>
                            <NavLink to="/settings" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', color: 'inherit', background: 'transparent' }}>
                                {({ isActive }) => (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: isActive ? 'var(--color-accent)' : 'var(--text-muted)', fontWeight: isActive ? 600 : 500 }}>
                                        <Settings size={20} />
                                        <span>Ajustes</span>
                                    </div>
                                )}
                            </NavLink>
                        </>
                    )}

                    <NavLink to="/products" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', color: 'inherit', background: 'transparent' }}>
                        {({ isActive }) => (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: isActive ? 'var(--color-accent)' : 'var(--text-muted)', fontWeight: isActive ? 600 : 500 }}>
                                <ShoppingBag size={20} />
                                <span>Catálogo</span>
                            </div>
                        )}
                    </NavLink>

                    <NavLink to="/cart" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : ''}`} style={{ justifyContent: 'flex-start', color: 'inherit', background: 'transparent' }}>
                        {({ isActive }) => (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: isActive ? 'var(--color-accent)' : 'var(--text-muted)', fontWeight: isActive ? 600 : 500 }}>
                                <ShoppingCart size={20} />
                                <span>Ventas / Caja</span>
                            </div>
                        )}
                    </NavLink>
                </div>
            </nav>

            <div style={{ padding: 'var(--spacing-4)', borderTop: '1px solid var(--border-light)' }}>
                <button onClick={logout} className="btn" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--color-danger)', gap: '0.75rem' }}>
                    <LogOut size={20} />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    );
}
