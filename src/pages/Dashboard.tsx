export function Dashboard() {
    return (
        <div>
            <header style={{ marginBottom: 'var(--spacing-8)' }}>
                <h2 className="text-3xl" style={{ fontWeight: 'bold' }}>Resumen Financiero</h2>
                <p className="text-muted">Bienvenido al panel de control de TechSolutions.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-6)' }}>
                <div className="card">
                    <h3 className="text-sm text-muted">Ventas Totales</h3>
                    <p className="text-3xl" style={{ marginTop: 'var(--spacing-2)' }}>S/ 12,450.00</p>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-success)' }}>+15% vs mes anterior</span>
                </div>
                <div className="card">
                    <h3 className="text-sm text-muted">Pedidos Pendientes</h3>
                    <p className="text-3xl" style={{ marginTop: 'var(--spacing-2)' }}>24</p>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-warning)' }}>Requieren atención</span>
                </div>
                <div className="card">
                    <h3 className="text-sm text-muted">Inventario Crítico</h3>
                    <p className="text-3xl" style={{ marginTop: 'var(--spacing-2)' }}>3</p>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-danger)' }}>Productos bajo stock</span>
                </div>
            </div>
        </div>
    );
}
