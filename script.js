const time = document.getElementById("time");

function showTime(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    if(hours < 10){
        hours = "0" + hours;
    }

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    time.textContent = `${hours}:${minutes}:${seconds}`;

}

showTime();

setInterval(showTime,1000);