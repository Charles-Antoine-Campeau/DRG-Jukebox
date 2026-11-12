var rotatePositive = false;
var playing = false;
var numberOfSongs = 0;
var playIndex = 0;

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

function activateTimeBox() {
    const timebox = document.getElementById("timeBox");
    if (document.getElementById("time").checked) {
        timebox.disabled = false;
    }
    else if (document.getElementById("complete").checked) {
        timebox.disabled = true;
    }
}

function getMusic() {
    /**
     * whoever this guy is, he is a wizard
     * https://stackoverflow.com/questions/43710173/upload-and-play-audio-file-js
     */

    var fileExplorer = document.getElementById("musicdir");
    var musicPlayerSource = document.getElementById("musicPlayerSource");

    musicPlayerSource.src = URL.createObjectURL(fileExplorer.files[playIndex]);
}

function changeMusicList() { 
    numberOfSongs = document.getElementById("musicdir").files.length;
    playIndex = Math.floor(Math.random() * numberOfSongs);
}

function stopMusic() {
    play.textContent = "PLAY";
    play.style.color = "#fe5d3e";
    musicPlayer.pause();
    playIndex = Math.floor(Math.random() * numberOfSongs);
    playing = false;
}

window.addEventListener("keydown", (e) => {
    switch (e.code) {
        case "Space":
            var play = document.getElementById("play");
            var musicPlayer = document.getElementById("musicPlayer");

            if (!playing) {
                if (numberOfSongs > 0) {
                    play.textContent = "STOP";
                    play.style.color = "#6ad04a";
                    getMusic();
                    musicPlayer.load();
                    musicPlayer.play();
                    playing = true;

                    if (document.getElementById("time").checked && document.getElementById("timeBox").value > 0) {
                        setTimeout(stopMusic, Number(document.getElementById("timeBox").value)*1000);
                    }

                }

            } else {
                stopMusic();
            }
            break;

        case "KeyP":
            const settings = document.getElementById("settings");
            
            if (settings.style.display == "none") {
                settings.style.display = "block";
            }
            else {
                settings.style.display = "none";
            }

            break;

        default:
            break;
    }
})
