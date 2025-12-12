import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { PayPalAdapter, YapeAdapter, PlinAdapter } from '../adapters/PaymentAdapters';
import type { IPaymentProcessor } from '../adapters/PaymentAdapters';
import { StandardPricingStrategy, VolumeDiscountStrategy, SeasonalPricingStrategy, VIPPricingStrategy } from '../patterns/PricingStrategies';
import { Trash2, RotateCcw, CreditCard, Smartphone } from 'lucide-react';

export function Checkout() {
    const { cart, removeFromCart, total, processOrder, undoLastOrder, setPricingStrategy, currentStrategy } = useCart();
    const [paymentMethod, setPaymentMethod] = useState<string>('paypal');
    const [isProcessing, setIsProcessing] = useState(false);
    const [lastOrderMessage, setLastOrderMessage] = useState<string | null>(null);

    const handlePayment = async () => {
        setIsProcessing(true);
        setLastOrderMessage(null);

        let processor: IPaymentProcessor;
        switch (paymentMethod) {
            case 'yape': processor = new YapeAdapter(); break;
            case 'plin': processor = new PlinAdapter(); break;
            default: processor = new PayPalAdapter();
        }

        const success = await processOrder(processor);
        if (success) {
            setLastOrderMessage(`¡Orden procesada exitosamente con ${processor.getProviderName()}!`);
        } else {
            setLastOrderMessage("Error al procesar la orden o stock insuficiente.");
        }
        setIsProcessing(false);
    };

    const handleStrategyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        if (val === 'standard') setPricingStrategy(new StandardPricingStrategy());
        if (val === 'volume') setPricingStrategy(new VolumeDiscountStrategy());
        if (val === 'seasonal') setPricingStrategy(new SeasonalPricingStrategy());
        if (val === 'vip') setPricingStrategy(new VIPPricingStrategy());
    };

    if (cart.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: 'var(--spacing-8)' }}>
                <h2 className="text-3xl" style={{ marginBottom: 'var(--spacing-4)' }}>Tu carrito está vacío</h2>
                <p className="text-muted">Ve al catálogo para agregar productos.</p>
                {lastOrderMessage && (
                    <div style={{ marginTop: 'var(--spacing-8)', padding: 'var(--spacing-4)', backgroundColor: 'var(--color-success)', color: 'white', borderRadius: 'var(--radius-md)' }}>
                        {lastOrderMessage}
                        <button
                            onClick={() => { undoLastOrder(); setLastOrderMessage("Orden revertida."); }}
                            className="btn"
                            style={{ marginLeft: '1rem', backgroundColor: 'white', color: 'var(--color-success)', fontSize: '0.875rem' }}
                        >
                            <RotateCcw size={16} style={{ marginRight: '5px' }} /> Deshacer Compra
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--spacing-8)' }}>
            {/* Cart Items */}
            <div>
                <h2 className="text-3xl" style={{ marginBottom: 'var(--spacing-6)' }}>Resumen de Compra</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                    {cart.map(item => (
                        <div key={item.product.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h4 className="text-lg">{item.product.name}</h4>
                                <p className="text-muted">Cant: {item.quantity} x S/ {item.product.price}</p>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
                                <span style={{ fontWeight: 'bold' }}>S/ {item.product.price * item.quantity}</span>
                                <button
                                    onClick={() => removeFromCart(item.product.id)}
                                    className="btn"
                                    style={{ color: 'var(--color-danger)', padding: '0.5rem' }}
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Undo Action (Command Pattern) */}
                <div style={{ marginTop: 'var(--spacing-8)' }}>
                    <button
                        onClick={undoLastOrder}
                        className="btn"
                        style={{ border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}
                    >
                        <RotateCcw size={18} style={{ marginRight: '0.5rem' }} />
                        Deshacer última acción (Debug)
                    </button>
                </div>
            </div>

            {/* Payment & Strategies */}
            <div className="card" style={{ height: 'fit-content' }}>
                <h3 className="text-xl" style={{ marginBottom: 'var(--spacing-6)' }}>Detalles de Pago</h3>

                {/* Strategy Selector */}
                <div style={{ marginBottom: 'var(--spacing-6)' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Política de Precios (Strategy Pattern)</label>
                    <select
                        onChange={handleStrategyChange}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}
                    >
                        <option value="standard">Estándar</option>
                        <option value="volume">Descuento Volumen (10%)</option>
                        <option value="seasonal">Temporada (15%)</option>
                        <option value="vip">Cliente VIP (30%)</option>
                    </select>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-info)', marginTop: '0.25rem' }}>
                        Aplicado: {currentStrategy.getName()}
                    </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', margin: 'var(--spacing-4) 0' }}></div>

                {/* Payment Method Selector */}
                <div style={{ marginBottom: 'var(--spacing-6)' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Método de Pago (Adapter Pattern)</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            className={`btn ${paymentMethod === 'paypal' ? 'btn-primary' : ''}`}
                            onClick={() => setPaymentMethod('paypal')}
                            style={{ flex: 1, border: paymentMethod !== 'paypal' ? '1px solid var(--border-light)' : 'none' }}
                        >
                            <CreditCard size={18} />
                        </button>
                        <button
                            className={`btn ${paymentMethod === 'yape' ? 'btn-primary' : ''}`}
                            onClick={() => setPaymentMethod('yape')}
                            style={{ flex: 1, border: paymentMethod !== 'yape' ? '1px solid var(--border-light)' : 'none', backgroundColor: paymentMethod === 'yape' ? '#892dc2' : '' }}
                            title="Yape"
                        >
                            <Smartphone size={18} /> Y
                        </button>
                        <button
                            className={`btn ${paymentMethod === 'plin' ? 'btn-primary' : ''}`}
                            onClick={() => setPaymentMethod('plin')}
                            style={{ flex: 1, border: paymentMethod !== 'plin' ? '1px solid var(--border-light)' : 'none', backgroundColor: paymentMethod === 'plin' ? '#00c7f2' : '' }}
                            title="Plin"
                        >
                            <Smartphone size={18} /> P
                        </button>
                    </div>
                </div>

                {/* Total */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-6)' }}>
                    <span className="text-muted">Total a Pagar:</span>
                    <span className="text-3xl" style={{ fontWeight: 'bold' }}>S/ {total.toFixed(2)}</span>
                </div>

                <button
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '1rem', fontSize: '1.125rem' }}
                    onClick={handlePayment}
                    disabled={isProcessing}
                >
                    {isProcessing ? 'Procesando...' : 'Confirmar Pago'}
                </button>
            </div>
        </div>
    );
}
