import { InventorySubject } from "./InventoryObserver";
import type { Product } from "../types";

export interface ICommand {
    execute(): boolean;
    undo(): void;
}

export class OrderManager {
    private history: ICommand[] = [];

    executeCommand(command: ICommand): boolean {
        const result = command.execute();
        if (result) {
            this.history.push(command);
        }
        return result;
    }

    undoLastCommand(): void {
        const command = this.history.pop();
        if (command) {
            console.log("[DESHACER] Revirtiendo última acción...");
            command.undo();
        } else {
            console.log("[DESHACER] No hay acciones para deshacer.");
        }
    }
}

export class PlaceOrderCommand implements ICommand {
    private inventory: InventorySubject;
    private product: Product;
    private quantity: number;

    constructor(inventory: InventorySubject, product: Product, quantity: number) {
        this.inventory = inventory;
        this.product = product;
        this.quantity = quantity;
    }

    execute(): boolean {
        if (this.product.stock >= this.quantity) {
            this.inventory.updateStock(this.product.id, -this.quantity);
            console.log(`Pedido procesado: ${this.quantity}x ${this.product.name}`);
            return true;
        } else {
            console.error(`Error: Stock insuficiente para ${this.product.name}`);
            return false;
        }
    }

    undo(): void {
        this.inventory.updateStock(this.product.id, this.quantity);
        console.log(`Pedido revertido: Devueltos ${this.quantity}x ${this.product.name} al inventario.`);
    }
}

export class AdjustPriceCommand implements ICommand {
    private product: Product;
    private oldPrice: number;
    private newPrice: number;

    constructor(product: Product, newPrice: number) {
        this.product = product;
        this.oldPrice = product.price;
        this.newPrice = newPrice;
    }

    execute(): boolean {
        this.product.price = this.newPrice;
        console.log(`Precio actualizado de ${this.product.name}: S/ ${this.oldPrice} -> S/ ${this.newPrice}`);
        return true;
    }

    undo(): void {
        this.product.price = this.oldPrice;
        console.log(`Precio restaurado de ${this.product.name}: S/ ${this.newPrice} -> S/ ${this.oldPrice}`);
    }
}
