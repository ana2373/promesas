//ejercicio 1 
function time():Promise<string>{
    return new Promise((resolve)=>{
        setTimeout(()=>resolve("proceso completado correctamente"), 2000);
    });
}
Promise.resolve(123).then((res)=>{
    return time();
}).then((res)=>{
    console.log(res);
});

//ejercicio 2, edad

function ValidacionEdad(edad: number):Promise<string>{
    return new Promise((resolve, reject) =>{
        if(edad >= 18){
            resolve("eres mayor de edad");
        }else{
            reject("eres menor edad");
        }
    });
}
ValidacionEdad(18)
.then((res)=> console.log(res))
.catch((error)=> console.log(error))

//ejercicio 3 Cree una función que simule la carga de datos desde un servidor utilizando setTimeout.

function CargarUsuarios(): Promise<string[]>{
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["juan","jose","maria"]);
        },3000)
    })
}
CargarUsuarios().then((usuarios)=>{
    console.log(usuarios);
})

//ejercicio 4

function obtenerNumeros(): Promise<number[]>{
    return Promise.resolve([1,2,3,4,5]);
}
obtenerNumeros()
.then((numeros)=>{
    return numeros.map(n => n * n);
})
.then((resultado) =>{
    console.log(resultado);
});

//ejercicio 5

function retirar(saldo: number, monto: number): Promise<string> {
    return new Promise((resolve, reject) => {
        if (saldo >= monto) {
            resolve("Retiro exitoso");
        } else {
            reject("Saldo insuficiente");
        }
    });
}
retirar(1000, 600)
.then((res) => console.log(res))
.catch((err) => console.log(err));

//ejercicio 6

function cargarUsuarios(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Ana", "Luis"]), 2000);
    });
}

function cargarProductos(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Café", "Pan"]), 1500);
    });
}

function cargarPedidos(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Pedido1", "Pedido2"]), 1000);
    });
}

Promise.all([cargarUsuarios(), cargarProductos(), cargarPedidos()])
    .then((resultados) => {
        console.log(resultados);
    });

//ejercicio 7

function* generarNumeros() {
    for (let i = 1; i <= 5; i++) {
        yield i;
    }
}

const generar = generarNumeros();

for (let numero of generar) {
    console.log(numero);
}

//ejercicio 8
function* pares(){
    for (let i=0; i <= 20; i+=2){
        yield i;
    }
}
for(let numero of pares()){
    console.log(numero);
}
//ejercicio 9

function* infinito() {
    let i = 1;
    while (true) {
        yield i++;
    }
}
const gen = infinito();

for (let i = 0; i < 10; i++) {
    console.log(gen.next().value);
}
//ejercicio 10

function* nombres(lista: string[]) {
    for (let nombre of lista) {
        yield nombre;
    }
}

const gen1 = nombres(["Ana", "Luis", "Carlos"]);

console.log(gen1.next().value);
console.log(gen1.next().value);
console.log(gen1.next().value);

//ejercicio 11

function* fibonacci() {
    let a = 0;
    let b = 1;

    while (true) {
        yield a;
        let siguiente = a + b;
        a = b;
        b = siguiente;
    }
}

const gen2 = fibonacci();

// mostrar primeros 10
for (let i = 0; i < 10; i++) {
    console.log(gen2.next().value);
}

//ejercicio 12

function* numeros(): Generator<number, void, number | undefined> {
    let num = 1;

    while (true) {
        let nuevo = yield num;
        if (nuevo !== undefined) {
            num = nuevo;
        } else {
            num++;
        }
    }
}

const gen3 = numeros();

console.log(gen3.next().value);      // 1
console.log(gen3.next().value);      // 2
console.log(gen3.next(10).value);    // 10
console.log(gen3.next().value);      // 11

//ejercicio 13

function obtenerUsuarios(): Promise<any[]> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 1, nombre: "Ana", correo: "ana@email.com" },
                { id: 2, nombre: "Luis", correo: "luis@email.com" }
            ]);
        }, 3000);
    });
}

obtenerUsuarios()
    .then((usuarios) => {
        usuarios.forEach(u => {
            console.log(`ID: ${u.id} - Nombre: ${u.nombre} - Correo: ${u.correo}`);
        });
    })
    .catch((error) => {
        console.log(error);
    });

//ejercicio 14

function usuarios(): Promise<string[]> {
    return new Promise(resolve => setTimeout(() => resolve(["Ana"]), 2000));
}

function productos(): Promise<string[]> {
    return new Promise(resolve => setTimeout(() => resolve(["Café"]), 1500));
}

function pedidos(): Promise<string[]> {
    return new Promise(resolve => setTimeout(() => resolve(["Pedido1"]), 1000));
}

Promise.all([usuarios(), productos(), pedidos()])
    .then((res) => {
        console.log(res);
    })
    .catch((err) => console.log(err));

//ejercicio 15
function autenticarUsuario(user: string, pass: string): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (user === "admin" && pass === "1234") {
                resolve("Login exitoso");
            } else {
                reject("Credenciales incorrectas");
            }
        }, 2000);
    });
}

autenticarUsuario("admin", "1234")
    .then(res => console.log(res))
    .catch(err => console.log(err));

//ejercicio 16

function* npares(arreglo: number[]) {
    for (let num2 of arreglo) {
        if (num2 % 2 === 0) {
            yield num2;
        }
    }
}

const numero2 = [1, 2, 3, 4, 5, 6];

for (let n2 of npares(numero2)) {
    console.log(n2);
}
//ejercicio 17

function obtenerNumeros2(): Promise<number[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([1, 2, 3, 4]);
        }, 2000);
    });
}

function* cuadrados(numeros: number[]) {
    for (let n of numeros) {
        yield n * n;
    }
}

obtenerNumeros2().then((nums) => {
    const gen = cuadrados(nums);

    for (let valor of gen) {
        console.log(valor);
    }
});

//ejercicio 18

function tarea(nombre: string, tiempo: number): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Tarea ${nombre} completada`);
        }, tiempo);
    });
}

function* listaTareas() {
    yield tarea("A", 1000);
    yield tarea("B", 2000);
    yield tarea("C", 1500);
}

async function ejecutar() {
    const gen = listaTareas();

    for (let t of gen) {
        const resultado = await t;
        console.log(resultado);
    }
}

ejecutar();
