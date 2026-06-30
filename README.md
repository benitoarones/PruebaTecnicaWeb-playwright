Automatización Frontend - Playwright & Cucumber
Este proyecto contiene la automatización de pruebas para la plataforma Sauce Demo.

Requisitos Previos
Node.js instalado (v16 o superior).

Navegador Google Chrome o Microsoft Edge.

Instalación
Abrir la terminal en la raíz de esta carpeta.

Ejecutar el siguiente comando para instalar las dependencias:
npm install

Instalar los navegadores de Playwright:
npx playwright install

Ejecución de Tests
Para ejecutar todos los escenarios de prueba:
npx cucumber-js

Generación de Reportes
Para generar el reporte visual en formato HTML después de la ejecución:
npx cucumber-js --format html:cucumber-report.html

El archivo se creará con el nombre cucumber-report.html en la raíz del proyecto.

Estructura del Proyecto
features/: Escenarios de prueba en lenguaje Gherkin (.feature).

step_definitions/: Lógica de los pasos de prueba en TypeScript.

page/: Objetos de página (Page Object Model) para interactuar con la web.

cucumber.js: Configuración del ejecutor de Cucumber.

playwright.config.ts: Configuración del motor de Playwright.