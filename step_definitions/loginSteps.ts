import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';
import { loginPage } from '../page/loginPage.js'; // Importamos tu clase con minúscula

let browser: Browser;
let page: Page;
let logeo: loginPage; // Declaramos la variable

Before(async () => {
    // Abrimos el navegador
    browser = await chromium.launch({ headless: false });
    page = await browser.newPage();
    // Creamos la instancia pasándole la página
    logeo = new loginPage(page);
});

After(async () => {
    // Cerramos el navegador al finalizar cada escenario
    await browser.close();
});

// --- PASOS DEL FEATURE ---

Given('que el usuario ingresa a la página de Sauce Demo', async () => {
    await logeo.navegador();
});

When('Se ingresa el usuario {string} y la contraseña {string}', async (user: string, pass: string) => {
    await logeo.ingresoCredenciales(user, pass);
});

When('Presiona el boton de inicio de sesion', async () => {
    await logeo.botonLogeo();
});

Then('Debería ingresar exitosamente a la pagina', async () => {
    // Verificamos que la URL contenga 'inventory'
    await expect(page).toHaveURL(/inventory.html/);
});

Then('se muestra el mensaje de error {string}', async (mensaje: string) => {
    const textoError = await logeo.lblMesajeError.textContent();
    expect(textoError).toBe(mensaje);
});

// --- PASOS DEL ESCENARIO DE COMPRA ---

When('El usuario agrega un producto al carrito', async () => {
    await logeo.agregarProducto();
});

When('El usuario ve el producto en el carrito', async () => {
    await logeo.carritoCompras();
});

When('El usuario completa el proceso de compra con los datos {string}, {string}, {string}', async (n, a, z) => {
    await logeo.datosCliente(n, a, z);
});

Then('se muestra el mensajed de confirmacion {string}', async (mensaje: string) => {
    const textoFinal = await logeo.lblMensajeConfirmacion.textContent();
    expect(textoFinal).toBe(mensaje);
});