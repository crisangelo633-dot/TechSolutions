export interface PaymentResult {
  success: boolean;
  transactionId: string;
  message: string;
}

export interface IPaymentProcessor {
  processPayment(amount: number): Promise<PaymentResult>;
  getProviderName(): string;
}

// Adaptee: PayPal (Simulation of a third-party SDK)
class PayPalService {
  makePayment(total: number): string {
    console.log(`PayPal: Charging $${total}...`);
    return `PAYPAL-${Math.floor(Math.random() * 1000000)}`;
  }
}

// Adapter for PayPal
export class PayPalAdapter implements IPaymentProcessor {
  private service: PayPalService;

  constructor() {
    this.service = new PayPalService();
  }

  async processPayment(amount: number): Promise<PaymentResult> {
    // Simulating async network request
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const transId = this.service.makePayment(amount);
    return {
      success: true,
      transactionId: transId,
      message: "Processed via PayPal"
    };
  }

  getProviderName(): string {
    return "PayPal";
  }
}

// Adaptee: Yape (Simulation)
class YapeService {
  yapear(monto: number): string {
    console.log(`Yapeando S/ ${monto}...`);
    return `YAPE-${Math.floor(Math.random() * 1000000)}`;
  }
}

// Adapter for Yape
export class YapeAdapter implements IPaymentProcessor {
  private service: YapeService;

  constructor() {
    this.service = new YapeService();
  }

  async processPayment(amount: number): Promise<PaymentResult> {
    await new Promise(resolve => setTimeout(resolve, 800));
    const code = this.service.yapear(amount);
    return {
      success: true,
      transactionId: code,
      message: "Yape realizado con éxito"
    };
  }

  getProviderName(): string {
    return "Yape";
  }
}

// Adaptee: Plin (Simulation)
class PlinService {
  sendMoney(amount: number): string {
    console.log(`Plin payment of S/ ${amount}...`);
    return `PLIN-${Math.floor(Math.random() * 1000000)}`;
  }
}

// Adapter for Plin
export class PlinAdapter implements IPaymentProcessor {
  private service: PlinService;

  constructor() {
    this.service = new PlinService();
  }

  async processPayment(amount: number): Promise<PaymentResult> {
    await new Promise(resolve => setTimeout(resolve, 900));
    const code = this.service.sendMoney(amount);
    return {
      success: true,
      transactionId: code,
      message: "Transferencia Plin exitosa"
    };
  }

  getProviderName(): string {
    return "Plin";
  }
}
