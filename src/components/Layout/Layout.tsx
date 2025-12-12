import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Layout() {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-body)' }}>
            <Sidebar />
            <main style={{ marginLeft: '260px', flex: 1, padding: 'var(--spacing-8)' }}>
                <div className="container">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
