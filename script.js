var rotatePositive = false;
var playing = false;

let rotation = setInterval(rotatePlayCredits, 750);

function rotatePlayCredits() {
    const play = document.getElementById("play");
    const credits = document.getElementById("credits");

    if (rotatePositive) {
        play.style.transform = "rotate(5deg) scale(1.1)";
        credits.style.transform = "rotate(5deg)";
    }
    else {
        play.style.transform = "rotate(-5deg) scale(0.9)";

        credits.style.transform = "rotate(-5deg)";
    }

    rotatePositive = !rotatePositive;
}

window.addEventListener("keydown", (e) => {
    switch (e.code) {
        case "Space":
            if (!playing) {
                var play = document.getElementById("play");
                play.textContent = "STOP";
                play.style.color = "#6ad04a";
                playing = true;
            } else {
                var play = document.getElementById("play");
                play.textContent = "PLAY";
                play.style.color = "#fe5d3e";
                playing = false;
            }
            break;

        case "Escape":
            break;

        default:
            break;
    }
})
