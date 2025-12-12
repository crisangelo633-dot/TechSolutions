import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import React, { createContext, useContext, useState, useCallback } from 'react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
    id: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    addToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((message: string, type: ToastType = 'info') => {
        const id = Math.random().toString(36).substring(7);
        setToasts(prev => [...prev, { id, message, type }]);

        // Auto dismiss
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 4000);
    }, []);

    const removeToast = (id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                zIndex: 9999
            }}>
                {toasts.map(toast => (
                    <div key={toast.id} className="card" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '16px',
                        minWidth: '300px',
                        backgroundColor: 'var(--bg-card)',
                        borderLeft: `4px solid ${toast.type === 'success' ? 'var(--color-success)' :
                                toast.type === 'error' ? 'var(--color-danger)' :
                                    toast.type === 'warning' ? 'var(--color-warning)' :
                                        'var(--color-info)'
                            }`,
                        animation: 'slideIn 0.3s ease-out'
                    }}>
                        {toast.type === 'success' && <CheckCircle size={20} color="var(--color-success)" />}
                        {toast.type === 'error' && <AlertTriangle size={20} color="var(--color-danger)" />}
                        {toast.type === 'warning' && <AlertTriangle size={20} color="var(--color-warning)" />}
                        {toast.type === 'info' && <Info size={20} color="var(--color-info)" />}

                        <span style={{ flex: 1, fontSize: '0.875rem' }}>{toast.message}</span>

                        <button onClick={() => removeToast(toast.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast must be used within ToastProvider');
    return context;
};
