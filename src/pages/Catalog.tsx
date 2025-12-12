import { Plus } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { useCart } from '../context/CartContext';

export function Catalog() {
    const { products } = useInventory();
    const { addToCart } = useCart();

    return (
        <div>
            <header style={{ marginBottom: 'var(--spacing-8)' }}>
                <h2 className="text-3xl" style={{ fontWeight: 'bold' }}>Catálogo de Productos</h2>
                <p className="text-muted">Explora nuestra variedad de soluciones tecnológicas.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--spacing-6)' }}>
                {products.map(product => (
                    <div key={product.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                        <div style={{ height: '160px', overflow: 'hidden', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-body)' }}>
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <h3 className="text-lg">{product.name}</h3>
                                <span className="text-lg" style={{ color: 'var(--color-primary)' }}>S/ {product.price}</span>
                            </div>
                            <p style={{ fontSize: '0.875rem', color: product.stock < 5 ? 'var(--color-danger)' : 'var(--text-muted)', marginTop: 'var(--spacing-2)' }}>
                                Stock: {product.stock} unidades
                                {product.stock < 5 && <span style={{ fontWeight: 'bold' }}> (¡Bajo!)</span>}
                            </p>
                        </div>

                        <button
                            className="btn btn-primary"
                            onClick={() => addToCart(product)}
                            disabled={product.stock === 0}
                            style={{ width: '100%', gap: '0.5rem', opacity: product.stock === 0 ? 0.5 : 1 }}
                        >
                            <Plus size={18} />
                            {product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
