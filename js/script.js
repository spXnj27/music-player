"use strict";

const loaderDiv = document.getElementById("loader");
const mainDiv = document.getElementById("main");
const songDiv = document.getElementById("song-Div");

songs.forEach((song, i) => {
  songDiv.innerHTML += `
    <div class="song">
      <img src="${song.img}" alt="${song.title}">
      <div class="song-Details">${song.title}<br>By ${song.artist}<br></div>
      <div class="play-Bt ${i}">
        <span class="material-icons">play_circle</span>
      </div>
    </div>
  `;
});

const playMusic = (button, audio) => {
  if (!button) {
    console.log("ERROR: Button not found.");
    return;
  }
  if (!audio) {
    console.log("ERROR: Audio not found.");
    return;
  }

  const icon = button.querySelector(".material-icons");
  audio.loop = false;

  button.addEventListener("click", () => {
    if (!audio.paused) {
      audio.pause();
      icon.textContent = "play_circle";
      return;
    }
    audio.play()
      .then(() => { icon.textContent = "pause_circle"; })
      .catch(err => console.log("playing FAILED: " + err.message));
  });

  audio.addEventListener("ended", () => {
    icon.textContent = "play_circle";
  });
};

const changeScreen = (first, second) => {
  first.style.display = "none";
  second.style.display = "block";
};

const init = () => {
  const buttons = document.getElementsByClassName("play-Bt");
  songs.forEach((song, i) => playMusic(buttons[i], new Audio(song.audio)));
  setTimeout(() => changeScreen(loaderDiv, mainDiv), 2000);
};

window.addEventListener("load", init);
