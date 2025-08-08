console.log("Welcome to Spotify")
// document.addEventListener('click', () => {
//   audioElement.play();
// });
let songIndex=0;
let audioElement = new Audio('song/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let songItems=Array.from(document.getElementsByClassName('songItem'));

let songs=[
    {songName: "Bawara Maan" , filePath: "song/1.mp3" , coverPath:"image/cover1.jpg"},
    {songName: "Manchalla" , filePath: "song/1.mp3" , coverPath:"image/cover2.jpg"},
    {songName: "Tu kisi rail si" , filePath: "song/1.mp3" , coverPath:"image/cover3.jpeg"},
    {songName: "Lagan Lagi" , filePath: "song/1.mp3" , coverPath:"image/cover4.jpeg"},
    {songName: "Teri ore" , filePath: "song/1.mp3" , coverPath:"image/cover5.jpeg"},
]

songItems.forEach((element,i)=>{
    // console.log(element,i);
   element.getElementsByTagName("img")[0].src=songs[i].coverPath;
   element.getElementsByClassName("songName")[0].innerText=songs[i].songName;
})


masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
     }
})

audioElement.addEventListener('timeupdate' ,()=>{
    console.log('timeupdate');
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    // console.log(progress);
    myProgressBar.value=progress;
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime=myProgressBar.value * audioElement.duration/100;

})
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
}

// Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
//     element.addEventListener('click', (e) => {
//         makeAllPlays();
//         e.target.classList.remove('fa-play-circle');
//         e.target.classList.add('fa-pause-circle');
//     });
// });
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element, index) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        
        // Update song index and audio source
        songIndex = index;
        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();

        // Update play/pause icon
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');

        // Also change masterPlay icon
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    });
});
// Initialize variables



