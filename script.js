const heartBtn =
document.getElementById("heartBtn");

const music =
document.getElementById("bgMusic");

if(localStorage.getItem("musicTime")){

  music.currentTime =
  localStorage.getItem("musicTime");

  music.play();
}

if(heartBtn){

  heartBtn.addEventListener(
    "click",
    () => {

      music.play();

      setInterval(() => {

        localStorage.setItem(
          "musicTime",
          music.currentTime
        );

      },1000);

      setTimeout(() => {

        window.location.href =
        "second.html";

      },1800);

    }
  );
}