const pianoKeys = document.querySelectorAll(" .piano-keys li")
/* test li
console.log(pianoKeys)*/

const noteFiles = {
    "C": "C_trimmed.mp3",
    "C♯": "Csharp_trimmed.mp3",
    "D": "D.m4a",
    "D♯": "Dsharp.m4a",
    "E": "E_trimmed.mp3",
    "F": "F_trimmed.mp3",
    "F♯": "Fsharp_trimmed.mp3",
    "G": "G_trimmed.mp3",
    "G♯": "Gsharp_trimmed.mp3",
    "A": "A_trimmed.mp3",
    "A♯": "Asharp_trimmed.mp3",
    "B": "B_trimmed.mp3",
};

function playTune(note) {
    const filename = noteFiles[note];

    if (!filename) return;

    const audio = new Audio('Sounds/Notes/' + filename);
    audio.play();
}

pianoKeys.forEach(key => {
    key.addEventListener("click", () =>{
        playTune(key.dataset.key);
    });
});