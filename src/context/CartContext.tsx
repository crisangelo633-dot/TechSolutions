import React, { createContext, useContext, useState } from 'react';
import type { Product } from '../types';
import { OrderManager, PlaceOrderCommand } from '../patterns/OrderCommands';
import { useInventory } from './InventoryContext';
import type { IPaymentProcessor } from '../adapters/PaymentAdapters';
import type { IPricingStrategy } from '../patterns/PricingStrategies';
import { StandardPricingStrategy } from '../patterns/PricingStrategies';

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    processOrder: (paymentMethod: IPaymentProcessor) => Promise<boolean>;
    undoLastOrder: () => void;
    total: number;
    setPricingStrategy: (strategy: IPricingStrategy) => void;
    currentStrategy: IPricingStrategy;
    calculateTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const { inventorySubject } = useInventory();
    const [orderManager] = useState(() => new OrderManager());
    const [pricingStrategy, setPricingStrategy] = useState<IPricingStrategy>(new StandardPricingStrategy());

    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId: string) => {
        setCart(prev => prev.filter(item => item.product.id !== productId));
    };

    const clearCart = () => setCart([]);

    const calculateTotal = () => {
        const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        return pricingStrategy.calculatePrice(subtotal);
    };

    const processOrder = async (paymentProcessor: IPaymentProcessor): Promise<boolean> => {
        console.log("Procesando orden...");
        const totalAmount = calculateTotal();

        // 1. Process Payment
        const paymentResult = await paymentProcessor.processPayment(totalAmount);

        if (paymentResult.success) {
            console.log(`Pago exitoso: ${paymentResult.message} (${paymentResult.transactionId})`);

            // 2. Execute Command for each item to update inventory
            let allSuccess = true;
            // We could group this into a single CompositeCommand transaction, but for now simple loop
            for (const item of cart) {
                const command = new PlaceOrderCommand(inventorySubject, item.product, item.quantity);
                const success = orderManager.executeCommand(command);
                if (!success) allSuccess = false;
            }

            if (allSuccess) {
                clearCart();
                return true;
            }
        }

        return false;
    };

    const undoLastOrder = () => {
        // This simple undo needs to be smarter to handle the batch of commands from cart
        // For this demo, let's assume we undo one by one or the manager handles it.
        // Ideally we should wrap the whole cart order in one command.
        // Let's just undo the last action for demonstration of the pattern.
        orderManager.undoLastCommand();
    };

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            clearCart,
            processOrder,
            undoLastOrder,
            total: calculateTotal(),
            setPricingStrategy,
            currentStrategy: pricingStrategy,
            calculateTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within CartProvider');
    return context;
};
