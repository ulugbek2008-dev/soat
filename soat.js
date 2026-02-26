
const minutElement = document.getElementById("minut");
const sekundElement = document.getElementById("sekund");
const tana = document.getElementById("tana");

let intervalId = null;
let minut = 25;
let sekund = 0;

function yangilash() {
    minutElement.innerText = minut.toString().padStart(2, "0");
    sekundElement.innerText = sekund.toString().padStart(2, "0");
}

function boshlash() {

    if(intervalId !== null) return;

    intervalId = setInterval(() => {

        if(minut === 0 && sekund === 0) {
            clearInterval(intervalId);
            intervalId = null;
            alert("Vaqt tugadi!");
            return;
        }

        if(sekund === 0){
            minut--;
            sekund = 59;
        } else {
            sekund--;
        }

        yangilash();

    }, 1000);
}

function pauza(){
    clearInterval(intervalId);
    intervalId = null;
}



function pomodoro(){
    pauza();
    minut = 25;
    sekund = 0;
    tana.className = "pomodoro";
    yangilash();
}

function qisqa(){
    pauza();
    minut = 5;
    sekund = 0;
    tana.className = "qisqa";
    yangilash();
}

function uzoq(){
    pauza();
    minut = 15;
    sekund = 0;
    tana.className = "uzoq";
    yangilash();
}