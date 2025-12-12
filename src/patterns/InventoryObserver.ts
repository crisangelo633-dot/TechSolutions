import type { Product } from "../types";

export interface Observer {
    update(product: Product): void;
}

export class InventorySubject {
    private observers: Observer[] = [];
    private products: Map<string, Product> = new Map();

    attach(observer: Observer): void {
        this.observers.push(observer);
    }

    detach(observer: Observer): void {
        const index = this.observers.indexOf(observer);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }

    notify(product: Product): void {
        for (const observer of this.observers) {
            observer.update(product);
        }
    }

    addProduct(product: Product): void {
        this.products.set(product.id, product);
    }

    getProduct(id: string): Product | undefined {
        return this.products.get(id);
    }

    getAllProducts(): Product[] {
        return Array.from(this.products.values());
    }

    updateStock(productId: string, quantityChange: number): void {
        const product = this.products.get(productId);
        if (product) {
            product.stock += quantityChange;
            // Notify observers whenever stock changes
            this.notify(product);
        }
    }
}

// Specific Observer: Low Stock Alert
export class LowStockAlertObserver implements Observer {
    private threshold: number;

    constructor(threshold: number = 5) {
        this.threshold = threshold;
    }

    update(product: Product): void {
        if (product.stock <= this.threshold) {
            console.warn(`[ALERTA DE STOCK] El producto "${product.name}" tiene stock bajo: ${product.stock} unidades.`);
            // In a real app, this could trigger a toast notification or email service
        }
    }
}

// Specific Observer: Auto Reorder (Simulation)
export class AutoReorderObserver implements Observer {
    update(product: Product): void {
        if (product.stock === 0) {
            console.log(`[AUTO-PEDIDO] Generando orden de compra automática para "${product.name}"...`);
        }
    }
}
