let nombreUsuario = prompt("Ingresa tu nombre:");
let edadUsuario = prompt("Ingresa tu edad:");

edadUsuario = Number(edadUsuario);

if (isNaN(edadUsuario)) {
    console.error("Error: Por favor, ingresa una edad válida en números.");
} else {

    if (edadUsuario < 18) {

        let mensajeMenor = `Hola ${nombreUsuario}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`;

        console.log(mensajeMenor);
        alert(mensajeMenor);

    } else {

        let mensajeMayor = `Hola ${nombreUsuario}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`;

        console.log(mensajeMayor);
        alert(mensajeMayor);
    }
}