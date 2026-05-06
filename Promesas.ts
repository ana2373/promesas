/*
// Creación de una promesa que se resuelve con el valor 123
const promise =  new Promise((resolve, reject) => {//resolve(123);
resolve(123);// Simulamos un error
});

promise.then((res) => {
    console.log('I get called:', res === 123);
});

//llamada catch para manejar errores
//const promise2 = new Promise((resolve, reject) => reject(new Error('algo malo a pasado')));
const promise2 = new Promise((resolve, reject) => {//reject(new Error('algo malo a pasado'));
    // Simulamos un error
    reject(new Error('algo malo a pasado'));//resolve(123);
});
// Manejo de la promesa con then y catch
promise2.catch((error) => {// Manejo del error
    console.error('tengo una llamada:', error.message);//console.log('tengo una llamada:', error.message);
});

//cadenas de promesas
// Creación de una promesa que se resuelve con el valor 123
Promise.resolve(123).then((res) => {//res es 123
    console.log(res);// Imprime 123
    return 456 ;// Retorna 456 para la siguiente promesa
}).then((res) => {//res es 456
    console.log(res);// Imprime 456
    return Promise.resolve(123);// Retorna una promesa resuelta con 123 para la siguiente promesa
}).then((res) => {//res es 123
    console.log(res);// Imprime 123
}) .then((res) => {//res es undefined porque el then anterior no retorna nada 
    console.log(res);// Imprime undefined 
    return Promise.resolve(123);// Retorna una promesa resuelta con 123 para la siguiente promesa
});

//manejo de errores
Promise.reject(new Error('something bad happened')).then((res) => {
    console.error(res);
    return 456;
}).then((res) => {
    console.log(res);
    return Promise.resolve(123);
}).catch((error) =>{
    console.log(error.message);
});

//cadenas de promesas
Promise.reject(new Error('something bad happened')).then((res) => {
    console.log(res);
    return 456;
}).catch((error) => {
    console.log(error.message);
    return Promise.resolve(123);
}).then((res) => {
    console.log(res);
});

//cadenas de peomesas,cualquier error ocurrido en un then llamara al metodo catch
Promise.resolve(123).then((res) => {
    throw new Error('something bad happened')
    return 456;
}).then((res) => {
    console.log(res);
}).catch((error) => {
    console.log(error.message);
});

//funciones devolviendo promesas
function iReturnPromiseAfter1Second(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => resolve("hello world!!"),1000);
    });
}
Promise.resolve(123).then((res) => {
    return iReturnPromiseAfter1Second();
}).then((res) =>{
    console.log(res);
});

// promesas paralelo
 function loadItem(id: number): Promise<{id: number}> {
    return new Promise((resolve) => {
        console.log('loading item', id);
        setTimeout(() =>  {
            resolve({id : id});
        }, 1000);
 });}
 let item1 , item2 ;

 loadItem(1).then((res) => {
    item1 = res;
    return loadItem(2);
}).then((res) => {
    item2 = res;
    console.log('done');
});
Promise.all([loadItem(1), loadItem(2)]).then((res) => {
    [item1, item2] = res;
    console.log('done');
});
//generators 

function* infiniteSequence() {
    var i = 0;
    while(true) {
        yield i++;
    }
}
var iterator = infiniteSequence();

while (true) {
    console.log(iterator.next());
}
    */
   /*
// generators 
function* idMaker() {
    let index = 0;
    while(index < 3) {
        yield index++;
    }
}
let gen = idMaker();
console.log(gen.next())
console.log(gen.next())
console.log(gen.next())
console.log(gen.next())
// generators con promesas

function* generator2(){
    console.log('execution started');
    yield 0;
    console.log('execution resumed');
    yield 1;
    console.log('execution resumed');
}
var iterator2 = generator();

//generators
function* generator() {
    var bar = yield 'console log';
    console.log(bar);
    yield 1;
}
const iterator = generator();
const foo = iterator.next();
console.log(foo.value);
const nextThing = iterator.next('un texto inyectado');
console.log(nextThing)

// exepciones
function* generator2(){
    try{
        yield 'fooo';
        throw Error("test");
    } catch(error){
        console.log(error.message);
    }
}
var iterator = generator2();
var foo = iterator.next();
console.log(foo.value);
var foo = iterator.next();
*/