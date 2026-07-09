const buttons = document.querySelectorAll(".sound-btn");
const volumeSlider = document.getElementById("volume");
const stopButton = document.getElementById("stopBtn");

let sounds = [];


// Play sounds

buttons.forEach(button => {

    button.addEventListener("click", function(){

        const soundFile = this.dataset.sound;


        const audio = new Audio(soundFile);


        audio.volume = volumeSlider.value / 100;


        audio.play();


        sounds.push(audio);


        // Remove finished sounds from array

        audio.addEventListener(
            "ended",
            () => {

                sounds = sounds.filter(
                    sound => sound !== audio
                );

            }
        );


    });

});



// Change volume

volumeSlider.addEventListener(
"input",
function(){

    sounds.forEach(sound => {

        sound.volume = this.value / 100;

    });

});



// Stop all playing sounds

stopButton.addEventListener(
"click",
function(){


    sounds.forEach(sound => {

        sound.pause();

        sound.currentTime = 0;

    });


    sounds=[];


});



// Keyboard shortcuts 1-12

document.addEventListener(
"keydown",
function(event){


    let key = Number(event.key);


    if(key >=1 && key<=12){

        buttons[key-1].click();

    }


});