const texto = `Eres una chica maravillosa, y mientras yo exista, siempre tendrás a alguien que te acompañe, te cuide y se sienta orgulloso de cada cosas que logres. Conocerte es, fue y siempre será lo mejor que me ha pasado en la vida. Lo único que quiero es verte feliz y recordarte que vales muchísimo,  mi vida se volvió más bonita desde que llegaste. También recordarte que  eres la chica más linda que mis ojos han visto, y puedo asegurarte que lo que siento por ti es único. Me encanta todo de ti, tu forma de ser, esos ojos, esos labios, esa delicadeza, la forma en la que comes me encanta, y no es por ser superficial pero como ya te dije enserio eres muy hermosa✨y hay cosas que aún no se de ti, pero se que mientras más te vaya conociendo, más me vas a encantar!!!. Y Si algún día te sientes sola, o necesitas hablar con alguien, no dudes en llamarme, quizá en clases este ocupado pero aún así, te responderé, incluso si es que te da una pesadilla y no puedes dormir yo te acompañaré aunque este medio dormido.\n\nTE QUIERO SANDRA✨`;

const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("verMensaje");
const musica = document.getElementById("musica");

let i = 0;

function escribir() {
    if (i < texto.length) {
        mensaje.textContent += texto[i];
        i++;

        const rect = mensaje.getBoundingClientRect();

        if (rect.bottom > window.innerHeight - 100) {
            window.scrollBy(0, 20);
        }

        setTimeout(escribir, 40);
    }
}

boton.addEventListener("click", () => {
    boton.style.display = "none";   // Oculta el botón

    mensaje.style.display = "block"; // Muestra el mensaje

    musica.play(); // Inicia la música

    escribir(); // Empieza el efecto de escritura
});























