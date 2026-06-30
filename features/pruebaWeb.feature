# language: es

Característica: Flujo de logeo  y compras en la pagina de sauce demo

  Antecedentes:
    Dado que el usuario ingresa a la página de Sauce Demo

  Escenario: Inicio de sesion exitoso
    Cuando Se ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    Y Presiona el boton de inicio de sesion
    Entonces Debería ingresar exitosamente a la pagina

  Escenario: Inicio de sesion fallido
    Cuando Se ingresa el usuario "locked_out_user" y la contraseña "secret_sauce"
    Y Presiona el boton de inicio de sesion
    Entonces se muestra el mensaje de error "Epic sadface: Sorry, this user has been locked out."

  Escenario: Flujo de compras exitoso
  Cuando Se ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    Y Presiona el boton de inicio de sesion
    Y El usuario agrega un producto al carrito
    Y El usuario ve el producto en el carrito
    Y El usuario completa el proceso de compra con los datos "Benito", "Prueba", "12345"
    Y se muestra el mensajed de confirmacion "Thank you for your order!"