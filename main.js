/** ¿Qué son operaciones asincronas en JS?
 * Son tareas que tardan un poco en completarse y que JS sigue ejecutando el resto del código, 
 * y regresa a la tarea cuando termina.
EJEMPLOS:
Temporizadores: Ejecutan código despues de un tiempo
Llamadas a APIs (fetch): Pedir datos a un servidor y devuelven la respuesta más tarde.
 */

/*
console.log("Paso 1");

setTimeout(() => {
    console.log("Paso 2");
}, 2000); //Despues de 2 seg.

console.log("Paso 3");
*/

///////////////////////////////////////
/** TRY - CATCH
 * Manejo de errores.
 * En el contexto de asincronía sirve para capturar errores que ocurren en operaciones async.
 * ¿Qué errores captura?
 * Errores de promesas rechazadas.
 * Errores lanzados con throw.
 * Errores de red, JSON inválido.
 */

/*
async function ejemplo() {
  try {
    throw new Error("Algo salió mal");
  } catch (e) {
    console.log(e.message);
  }
}
ejemplo()

*/

//Validación dentro de una función asincróna.
/*
async function login(usuario, contraseña) {
    //Simulación de loader.
    console.log("Iniciando login ...");

    try {
        if (!usuario || !contraseña) {
        throw new Error("Usuario o contraseña vacíos");
        }

        // Simulamos petición al servidor
        const respuesta = await new Promise((resolve, reject) => {
        setTimeout(() => {
            const conexionExitosa = false;

            if(conexionExitosa) {
                resolve("Login exitoso.")
            } else {
                reject(new Error ("Error de conexión en la BD."));
            }         
        }, 1000);
        });

        console.log(respuesta);

    } catch (error) {
        console.log("Login falló:", error.message || "Ocurrio un error.");
    } finally { //Opcional --> Se suele usar para: Ocultar un Loader, Cerrar una cncexión a BD, mostrar mnsj fiales al usuario.
        console.log("Proceso de login finalizado.")
    }
    }

    login("Jenn", "1234"); // Simulación de datos ingresados por el cliente.
*/
