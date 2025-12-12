# TechSolutions Platform

Plataforma integral web para la gestión de ventas, inventario y reportes financieros diseñada para PYMES (Caso: TechSolutions S.A.).

##  Tecnologías

-   **Frontend**: React 18
-   **Lenguaje**: TypeScript
-   **Build Tool**: Vite
-   **Estilos**: Vanilla CSS con Variables (Diseño Responsivo & Dark Mode)
-   **Iconos**: Lucide React
-   **Routing**: React Router DOM

##  Instalación y Ejecución

###  Inicio Rápido

Despues de clonar el repositorio, ejecuta los siguientes comandos:

```bash
# 1. Instalar las dependencias (solo la primera vez)
npm install

# 2. Iniciar el servidor
npm run dev
```

Una vez iniciado, abre tu navegador en: **http://localhost:5173**

##  Credenciales de Acceso

El sistema cuenta con un Login simulado con Roles (RBAC):

-   **Rol: Administrador**
    -   *Acceso Total*: Dashboard Financiero, Catálogo, Ventas, Ajustes.
    -   *Cómo entrar*: En la pantalla de login, selecciona **"Ingresar como Administrador"**.

-   **Rol: Vendedor**
    -   *Acceso Limitado*: Solo Catálogo y Ventas.
    -   *Restricción*: Si intenta acceder al Dashboard o Ajustes, el sistema denegará el acceso.
    -   *Cómo entrar*: Selecciona **"Ingresar como Vendedor"**.

## Patrones de Diseño Implementados

El núcleo del proyecto se basa en patrones robustos:

1.  **Adapter Pattern**: Estandarización de pasarelas de pago (PayPal, Yape, Plin).
2.  **Strategy Pattern**: Estrategias de precios flexibles (Descuento por Volumen, VIP, Estacional).
3.  **Observer Pattern**: Sistema de alertas automáticas para stock bajo.
4.  **Command Pattern**: Encapsulamiento de órdenes para permitir la funcionalidad "Deshacer" (Undo).
5.  **Proxy Pattern**: Control de seguridad y acceso basado en roles para rutas protegidas.
6.  **Template Method Pattern**: Generación de reportes (CSV/PDF) con estructura base y pasos personalizables.
7.  **Decorator / Context**: Manejo global de temas (Modo Oscuro/Claro).

##  Funcionalidades Destacadas

-   **Gestión de Inventario**: Visualización visual con imágenes y alertas de stock.
-   **Carrito y Caja (Checkout)**: Procesamiento de pedidos con múltiples métodos de pago.
-   **Ajustes**: Cambio de tema (Claro/Oscuro) y Simulación de Exportación de datos.
-   **UX**: Notificaciones tipo "Toast" para feedback inmediato.

---
