import { useTheme } from '../context/ThemeContext';
import { useInventory } from '../context/InventoryContext';
import { useToast } from '../context/ToastContext';
import { CSVReportGenerator, PDFReportGenerator } from '../patterns/ReportGenerator';
import { Moon, Sun, FileText, Download } from 'lucide-react';

export function Settings() {
    const { theme, toggleTheme } = useTheme();
    const { products } = useInventory();
    const { addToast } = useToast();

    const handleExport = (type: 'csv' | 'pdf') => {
        addToast(`Generando reporte ${type.toUpperCase()}...`, 'info');

        setTimeout(() => {
            const generator = type === 'csv' ? new CSVReportGenerator() : new PDFReportGenerator();
            const content = generator.generateReport(products);
            console.log(content); // In real app, trigger download

            addToast(`Reporte descargado exitosamente. (Ver consola)`, 'success');
        }, 1500);
    };

    return (
        <div>
            <header style={{ marginBottom: 'var(--spacing-8)' }}>
                <h2 className="text-3xl" style={{ fontWeight: 'bold' }}>Ajustes y Configuración</h2>
                <p className="text-muted">Personaliza la plataforma y exporta datos.</p>
            </header>

            <div style={{ display: 'grid', gap: 'var(--spacing-6)' }}>

                {/* Theme Settings */}
                <div className="card">
                    <h3 className="text-xl" style={{ marginBottom: 'var(--spacing-4)' }}>Apariencia</h3>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <p style={{ fontWeight: 600 }}>Modo Oscuro</p>
                            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Cambia entre tema claro y oscuro.</p>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className="btn"
                            style={{
                                backgroundColor: theme === 'dark' ? 'var(--color-accent)' : 'var(--bg-body)',
                                color: theme === 'dark' ? 'white' : 'inherit',
                                border: '1px solid var(--border-light)'
                            }}
                        >
                            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                            <span style={{ marginLeft: '0.5rem' }}>{theme === 'dark' ? 'Activado' : 'Desactivado'}</span>
                        </button>
                    </div>
                </div>

                {/* Reports */}
                <div className="card">
                    <h3 className="text-xl" style={{ marginBottom: 'var(--spacing-4)' }}>Reportes (Patrón Template Method)</h3>
                    <p className="text-muted" style={{ marginBottom: 'var(--spacing-4)' }}>Exporta el inventario actual en diferentes formatos.</p>

                    <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
                        <button onClick={() => handleExport('csv')} className="btn" style={{ border: '1px solid var(--border-light)' }}>
                            <FileText size={18} style={{ marginRight: '0.5rem', color: 'var(--color-success)' }} />
                            Exportar CSV
                        </button>
                        <button onClick={() => handleExport('pdf')} className="btn" style={{ border: '1px solid var(--border-light)' }}>
                            <Download size={18} style={{ marginRight: '0.5rem', color: 'var(--color-danger)' }} />
                            Exportar PDF
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
