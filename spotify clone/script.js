
console.log("lest start")

async function getsongs() {
    let a=await fetch("./songs/");
    let response=await a.text()
    console.log(response);
    let div=document.createElement("div")
    div.innerHTML=response;
    let as=div.querySelectorAll("a")
    console.log(as);
    let songs=[];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href)
        } 
    }
    return songs;
}
async function main(params) {
    let songs=await getsongs();
    console.log(songs);

    var audio=new Audio(songs[0]);
    audio.play();
}
main();



let audio = new Audio("songs/Zeher.mp3");

audio.addEventListener("loadedmetadata", () => {
    console.log("Song loaded");
    console.log(audio.duration);
    document.querySelector(".songinfo").innerHTML = "Zeher";
    document.querySelector(".songtime").innerHTML = audio.duration;
});

let playbtn = document.querySelector(".playbtn");

console.log(playbtn);

playbtn.addEventListener("click", () => {

    if (audio.paused) {
        audio.play();
    }
    else {
        audio.pause();
    }

});

let play = document.querySelector(".songbuttons img:nth-child(2)");

play.addEventListener("click", () => {
    if (audio.paused) {
        audio.play();
    }
    else {
        audio.pause();
    }
});

audio.addEventListener("play", () => {
    play.src = "pause.svg";
});

audio.addEventListener("pause", () => {
    play.src = "play.svg";
});

let songinfo = document.querySelector(".songinfo");
let songtime = document.querySelector(".songtime");
let circle = document.querySelector(".circle");

function formatTime(time) {
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);
    return String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}

audio.addEventListener("loadedmetadata", () => {
    songinfo.innerHTML = audio.src.split("/").pop().replace(".mp3", "");
    songtime.innerHTML = "00:00 / " + formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    songtime.innerHTML = formatTime(audio.currentTime) + " / " + formatTime(audio.duration);
    circle.style.left = (audio.currentTime / audio.duration) * 100 + "%";
});

document.querySelector(".seekbar").addEventListener("click", e => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    circle.style.left = percent + "%";
    audio.currentTime = (audio.duration * percent) / 100;
});

let hamburger = document.querySelector(".hamburger");
let left = document.querySelector(".left");

hamburger.addEventListener("click", () => {
    left.classList.toggle("show");
});

let previous = document.querySelector(".songbuttons img[alt='previous']");
let next = document.querySelector(".songbuttons img[alt='next']");

function playMusic(track) {
    audio.src = track;
    audio.play();
}

previous.addEventListener("click", () => {

    audio.pause();

    let index = songs.indexOf(audio.src);

    if (index - 1 >= 0) {
        playMusic(songs[index - 1]);
    }

});


next.addEventListener("click", () => {

    audio.pause();

    let index = songs.indexOf(audio.src);

    if (index + 1 < songs.length) {
        playMusic(songs[index + 1]);
    }

});
