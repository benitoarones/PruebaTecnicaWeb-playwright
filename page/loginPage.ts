import { Page, Locator } from '@playwright/test';

export class loginPage {
    readonly page: Page;
    // Definición de Locators
    readonly txtUsuario: Locator;
    readonly txtContraseña: Locator;
    readonly btnLogeo: Locator;
    readonly lblMesajeError: Locator;
    readonly btnAgregar: Locator;
    readonly iconoCar: Locator;
    readonly btnCheckout: Locator;
    readonly txtNombre: Locator;
    readonly txtApellido: Locator;
    readonly txtCodigoPostal: Locator;
    readonly btnContinuar: Locator;
    readonly btnFinal: Locator;
    readonly lblMensajeConfirmacion: Locator;

    constructor(page: Page) {
        this.page = page;
        this.txtUsuario = page.locator('[data-test="username"]');
        this.txtContraseña = page.locator('[data-test="password"]');
        this.btnLogeo = page.locator('[data-test="login-button"]');
        this.lblMesajeError = page.locator('[data-test="error"]');
        this.btnAgregar = page.locator('button[id^="add-to-cart"]').first();
        this.iconoCar = page.locator('.shopping_cart_link');
        this.btnCheckout = page.locator('[data-test="checkout"]');
        this.txtNombre = page.locator('[data-test="firstName"]');
        this.txtApellido = page.locator('[data-test="lastName"]');
        this.txtCodigoPostal = page.locator('[data-test="postalCode"]');
        this.btnContinuar = page.locator('[data-test="continue"]');
        this.btnFinal = page.locator('[data-test="finish"]');
        this.lblMensajeConfirmacion = page.locator('.complete-header');
    }

    // Métodos de Acción que usarán tus Steps
    async navegador() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async ingresoCredenciales(user: string, pass: string) {
        await this.txtUsuario.fill(user);
        await this.txtContraseña.fill(pass);
    }

    async botonLogeo() {
        await this.btnLogeo.click();
    }

    async agregarProducto() {
        await this.btnAgregar.click();
    }

    async carritoCompras() {
        await this.iconoCar.click();
        await this.btnCheckout.click();
    }

    async datosCliente(first: string, last: string, zip: string) {
        await this.txtNombre.fill(first);
        await this.txtApellido.fill(last);
        await this.txtCodigoPostal.fill(zip);
        await this.btnContinuar.click();
        await this.btnFinal.click();
    }
}