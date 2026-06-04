console.log("hello")
    let currentSong= new Audio();
let songs;
let songul;

let currfolder;
function secondsToMinutes(seconds) {
  if (isNaN(seconds)) return "00:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60); // ✅ FIX

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function attachSongClickEvents() {
    Array.from(songul.getElementsByTagName("li")).forEach(li => {
        li.addEventListener("click", () => {
            playmusic(li.querySelector(".info div").innerHTML.trim());
        });
    });
}


async function getsongs(folder) {
    currfolder=folder;
    let a = await fetch(`http://127.0.0.1:3000/${currfolder}/`)
    let response = await a.text();

    let div = document.createElement("div")
    div.innerHTML = response;

    let as = div.getElementsByTagName("a")
    songs = []


    for (let i = 0; i < as.length; i++) {
        const href = as[i].getAttribute("href"); // get raw href from HTML
        if (href && href.endsWith(".mp3")) {
            const decoded = decodeURIComponent(href);   // decode %5C -> \
            const filename = decoded.split(/[/\\]/).pop(); // split on / or \ and take last part
            songs.push(filename);                        // add clean filename
        }
    }
return songs;




}

const playmusic=(track,pause=false)=>{
currentSong.src = `${currfolder}/${track}`
    if(!pause){
    currentSong.play()
    play.src="pause.svg"}
document.querySelector(".songinfo").innerHTML=decodeURI(track)
document.querySelector(".songtime").innerHTML="00:00/00:00"

}


// async function displayAlbums(){
//      let a = await fetch(`http://127.0.0.1:3000/songs/`)
//     let response = await a.text();
//     let div = document.createElement("div")
//     div.innerHTML = response;
//     let anchors=div.getElementsByTagName("a")
//     let cardcontainer=document.querySelector(".cardcontainer")
//     Array.from(anchors).forEach(async e=>{
//         if(e.href.includes("/songs")){
//             let folder= e.href.split("/").slice(-2)[0]
//             //get the meta data of this folder
//                  let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)
//                      let response = await a.json();

// cardcontainer.innerHTML=cardcontainer.innerHTML+ `<div data-folder="${folder}" class="card">
//                         <div   class="play">
//                             <svg width="50" height="50" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
//                                 <circle cx="60" cy="60" r="55" fill="#1DB954" />

//                                 <polygon points="50,40 50,80 85,60" fill="#000000" stroke="#000000" stroke-width="6"
//                                     stroke-linejoin="round" />
//                             </svg>

//                         </div>
//                         <img src="/songs/${folder}/cover.jpg" alt="">
//                         <h2>${response.title}</h2>
//                         <p>${response.description}</p>
//                     </div>`
//         }
//     })


     

// }
async function displayAlbums(){
    console.log("displayAlbums started");
    let a = await fetch(`http://127.0.0.1:3000/songs/`)
    let response = await a.text();
    console.log("Fetched /songs/, response length:", response.length);
    
    let div = document.createElement("div")
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a")
    console.log("Found anchors:", anchors.length);
    
    let cardcontainer = document.querySelector(".cardcontainer")
    console.log("Card container found:", cardcontainer);
    
    let array = Array.from(anchors)
    for(let i = 0; i < array.length; i++){
        const e = array[i];
        let decodedHref = decodeURIComponent(e.href); // ✅ Decode the URL
        console.log("Checking anchor:", decodedHref);
        
        // Check for both / and \ to handle Windows paths
        if((decodedHref.includes("/songs/") || decodedHref.includes("\\songs\\")) && !decodedHref.includes(".html") && !decodedHref.includes(".mp3")){
            // Extract folder name - handle both / and \
            let parts = decodedHref.split(/[/\\]/); // Split on both / and \
            let folder = parts[parts.length - 2]; // Get second to last part
            console.log("Found folder:", folder);
            
            // Get the metadata of this folder
            try {
                let fetchUrl = `http://127.0.0.1:3000/songs/${folder}/info.json`;
                console.log("Fetching:", fetchUrl);
                
                let a = await fetch(fetchUrl)
                let response = await a.json();
                console.log("Got info.json for", folder, ":", response);
                
                cardcontainer.innerHTML += `<div data-folder="${folder}" class="card">
                    <div class="play">
                        <svg width="50" height="50" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="60" cy="60" r="55" fill="#1DB954" />
                            <polygon points="50,40 50,80 85,60" fill="#000000" stroke="#000000" stroke-width="6" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <img src="/songs/${folder}/cover.jpg" alt="">
                    <h2>${response.title}</h2>
                    <p>${response.description}</p>
                </div>`
                
                console.log("Card added for:", folder);
            } catch(error) {
                console.log(`Could not fetch info for ${folder}:`, error)
            }
        }
    }
    console.log("displayAlbums finished");
}

async function main() {
    // get list of all songs
    await getsongs("songs/ncs")
    
playmusic(songs[0],true)
//dsiplay all albums on the page
await displayAlbums();  // ✅ wait for albums to render
songul = document.querySelector(".songlist").getElementsByTagName("ol")[0]
songul.innerHTML = ""
    for (const song of songs) {
        songul.innerHTML = songul.innerHTML + `<li>
        
   
                                <img width="20px" src="music.svg" class="invert" alt="">
                            <div class="info">
                                <div> ${song
            // .replaceAll("%20", " ").replaceAll("_", " ")
            }</div>
                                <div>Abdullah</div>
                            </div>
                            <div class="playnow">
                                <span>play now</span>
                            </div>
                            <img width="30px" src="play.svg"  alt="">
       </li>` ;

    }

    //attach an event listener to each song
    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e=>{
e.addEventListener("click",element=>{
    console.log(e.querySelector(".info").firstElementChild.innerHTML)
    playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
})
    })
    
    //Attach an event listener to play, next and previous
    play.addEventListener("click",()=>{
        if(currentSong.paused){
currentSong.play()
play.src="pause.svg"
        }
        else{
            currentSong.pause()
play.src="play.svg"
        }
    })

    //Listen for time update event
    currentSong.addEventListener("timeupdate",()=>{
        console.log(currentSong.currentTime,currentSong.duration)
        document.querySelector(".songtime").innerHTML=`${secondsToMinutes(currentSong.currentTime)}/${secondsToMinutes(currentSong.duration)}`
   document.querySelector(".circle").style.left=(currentSong.currentTime/currentSong.duration)*100 +"%";
    })

    //add an event listener to seekbar
    document.querySelector(".seekbar").addEventListener("click", e=>{
        let percentage=(e.offsetX/e.target.getBoundingClientRect().width)*100;
        document.querySelector(".circle").style.left=percentage+"%"
        currentSong.currentTime=((currentSong.duration)*percentage)/100
    })
      //add an event listener to hamburger
    document.querySelector(".hamburger").addEventListener("click", ()=>{
        document.querySelector(".left").style.left="0"
    })
     //add an event listener to close hamburger
    document.querySelector(".close").addEventListener("click", ()=>{
        document.querySelector(".left").style.left="-120%"
    })
    // add an event listener for next
    next.addEventListener("click", () => {
    currentSong.pause();
    console.log("next song clicked");

    let currentFile = decodeURIComponent(
        currentSong.src.split("/").slice(-1)[0]
    );

    let index = songs.indexOf(currentFile);

    if (index + 1 < songs.length) {
        playmusic(songs[index + 1]);
    }
});

    // add an event listener for previous
   previous.addEventListener("click", () => {
    currentSong.pause();
    console.log("previous song clicked");

    let currentFile = decodeURIComponent(
        currentSong.src.split("/").slice(-1)[0]
    );

    let index = songs.indexOf(currentFile);

    if (index - 1 >= 0) {
        playmusic(songs[index - 1]);
    }
});
//  add an event to volume button
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
    console.log("Setting volume to",e.target.value,"/100")
    currentSong.volume=parseInt(e.target.value)/100
})

// load the song when card is clicked
Array.from(document.getElementsByClassName("card")).forEach(e=>{

    e.addEventListener("click",async item=>{
        songs=await getsongs(`songs/${item.currentTarget.dataset.folder}`)
        songul.innerHTML = "";
for (const song of songs) {
  songul.innerHTML += `<li>
    <img width="20px" src="music.svg" class="invert">
    <div class="info">
      <div>${song}</div>
      <div>Abdullah</div>
    </div>
    <img width="30px" src="play.svg">
  </li>`;
}
attachSongClickEvents();
 // ✅ Play the first song automatically
        if(songs.length > 0) {
            playmusic(songs[0]);}


    })
})
//event listener for mute the track
document.querySelector(".volume>img").addEventListener("click",e=>{
if(e.target.src.includes("volume.svg")){
    e.target.src=e.target.src.replace("volume.svg","mute.svg")
    currentSong.volume=0;
    document.querySelector(".range").getElementsByTagName("input")[0].value=0;
}
else{
    e.target.src=e.target.src.replace("mute.svg","volume.svg")
    currentSong.volume=.10;
    document.querySelector(".range").getElementsByTagName("input")[0].value=10;
}
})
}

main()
