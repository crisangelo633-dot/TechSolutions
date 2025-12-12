export interface IPricingStrategy {
    calculatePrice(basePrice: number): number;
    getName(): string;
}

export class StandardPricingStrategy implements IPricingStrategy {
    calculatePrice(basePrice: number): number {
        return basePrice;
    }
    getName(): string {
        return "Precio Estándar";
    }
}

export class VolumeDiscountStrategy implements IPricingStrategy {
    calculatePrice(basePrice: number): number {
        // 10% discount
        return basePrice * 0.9;
    }
    getName(): string {
        return "Descuento por Volumen (10%)";
    }
}

export class SeasonalPricingStrategy implements IPricingStrategy {
    calculatePrice(basePrice: number): number {
        // 20% surcharge/discount or specific logic. Let's say 15% discount for season.
        return basePrice * 0.85;
    }
    getName(): string {
        return "Promoción Estacional (15%)";
    }
}

export class VIPPricingStrategy implements IPricingStrategy {
    calculatePrice(basePrice: number): number {
        return basePrice * 0.70;
    }
    getName(): string {
        return "Precio VIP (30% OFF)";
    }
}
