var rotatePositive = false;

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