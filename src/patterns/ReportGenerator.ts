import type { Product } from "../types";

// Abstract Class: Template Method
export abstract class ReportGenerator {
    generateReport(data: Product[]): string {
        const formattedData = this.formatData(data);
        const header = this.createHeader();
        const footer = this.createFooter();

        return `${header}\n${formattedData}\n${footer}`;
    }

    // Primitive operations to be implemented by subclasses
    protected abstract formatData(data: Product[]): string;
    protected abstract getFileExtension(): string;

    protected createHeader(): string {
        return `--- REPORT GENERATED ON ${new Date().toLocaleDateString()} ---`;
    }

    protected createFooter(): string {
        return `--- END OF REPORT ---`;
    }
}

export class CSVReportGenerator extends ReportGenerator {
    protected formatData(data: Product[]): string {
        const header = "ID,Name,Price,Stock,Category";
        const rows = data.map(p => `${p.id},${p.name},${p.price},${p.stock},${p.category}`);
        return [header, ...rows].join('\n');
    }

    protected getFileExtension(): string {
        return 'csv';
    }
}

// Simulating PDF generation with text layout
export class PDFReportGenerator extends ReportGenerator {
    protected formatData(data: Product[]): string {
        return data.map(p => {
            return `
        PRODUCT: ${p.name}
        -------------------
        Price: S/ ${p.price}
        Stock: ${p.stock}
        Category: ${p.category}
        `;
        }).join('\n');
    }

    protected getFileExtension(): string {
        return 'pdf';
    }
}
