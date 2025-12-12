export type UserRole = 'admin' | 'seller' | 'guest';

export interface User {
    id: string;
    name: string;
    role: UserRole;
}

export interface IResourceAccess {
    canAccess(resource: string): boolean;
}

// Real Subject
class AccessControl implements IResourceAccess {
    canAccess(_resource: string): boolean {
        return true; // By default, access is allowed if you reach here
    }
}

// Proxy: Security Layer
export class SecurityProxy implements IResourceAccess {
    private user: User;
    private accessControl: AccessControl;

    constructor(user: User) {
        this.user = user;
        this.accessControl = new AccessControl();
    }

    canAccess(resource: string): boolean {
        console.log(`[SecurityProxy] Verificando acceso de ${this.user.name} (${this.user.role}) a ${resource}`);

        if (this.user.role === 'admin') {
            return this.accessControl.canAccess(resource);
        }

        if (this.user.role === 'seller') {
            const forbidden = ['dashboard-financials', 'settings', 'inventory-edit'];
            if (forbidden.includes(resource)) {
                console.warn(`[SecurityProxy] ACCESO DENEGADO a ${resource}`);
                return false;
            }
            return this.accessControl.canAccess(resource);
        }

        return false;
    }
}
