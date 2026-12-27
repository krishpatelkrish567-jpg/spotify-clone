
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


let buttons = document.querySelectorAll(".playbtn");
buttons.forEach(button => {
   button.addEventListener("click", () => {
        let song = button.dataset.song;
        if (audio.src.endsWith(song) && !audio.paused) {
            audio.pause();
        }
        else {
            audio.pause();
            audio.src = song;
            audio.play();
        }
    });
});
