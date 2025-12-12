import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Product } from '../types';
import { InventorySubject, LowStockAlertObserver } from '../patterns/InventoryObserver';

interface InventoryContextType {
    products: Product[];
    inventorySubject: InventorySubject;
    reloadProducts: () => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

// Mock Data
const MOCK_PRODUCTS: Product[] = [
    { id: '1', name: 'Laptop Gamer X1', price: 4500, stock: 10, category: 'Computadoras', imageUrl: 'https://placehold.co/300x200/1a1a1a/FFF?text=Laptop+Gamer' },
    { id: '2', name: 'Mouse Inalámbrico Pro', price: 120, stock: 50, category: 'Accesorios', imageUrl: 'https://placehold.co/300x200/2563eb/FFF?text=Mouse+Pro' },
    { id: '3', name: 'Monitor 4K Ultra', price: 1800, stock: 5, category: 'Monitores', imageUrl: 'https://placehold.co/300x200/D97706/FFF?text=Monitor+4K' }, // Low stock
    { id: '4', name: 'Teclado Mecánico RGB', price: 350, stock: 15, category: 'Accesorios', imageUrl: 'https://placehold.co/300x200/db2777/FFF?text=Teclado+RGB' },
    { id: '5', name: 'Silla Ergonómica', price: 800, stock: 2, category: 'Mobiliario', imageUrl: 'https://placehold.co/300x200/059669/FFF?text=Silla+Ergo' }, // Critical
];

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [inventorySubject] = useState(() => new InventorySubject());
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        // Initialize
        const alertSystem = new LowStockAlertObserver(5);
        inventorySubject.attach(alertSystem);

        // Load Data
        MOCK_PRODUCTS.forEach(p => inventorySubject.addProduct({ ...p }));
        setProducts(inventorySubject.getAllProducts());

        // Create a custom observer to sync React State
        const reactStateObserver = {
            update: () => {
                // Force update
                setProducts([...inventorySubject.getAllProducts()]);
            }
        };
        inventorySubject.attach(reactStateObserver);

        return () => {
            inventorySubject.detach(alertSystem);
            inventorySubject.detach(reactStateObserver);
        };
    }, [inventorySubject]);

    const reloadProducts = () => {
        setProducts(inventorySubject.getAllProducts());
    };

    return (
        <InventoryContext.Provider value={{ products, inventorySubject, reloadProducts }}>
            {children}
        </InventoryContext.Provider>
    );
};

export const useInventory = () => {
    const context = useContext(InventoryContext);
    if (!context) throw new Error('useInventory must be used within InventoryProvider');
    return context;
};
