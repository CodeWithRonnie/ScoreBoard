let scoreForHome = 0;
let scoreForGuest = 0;
let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById("guest-score");

function homeIncrement0(){
    scoreForHome += 1;
    homeScore.innerText = scoreForHome;
}

function homeIncrement1(){
    scoreForHome += 2;
    homeScore.innerText = scoreForHome;
}

function homeIncrement2(){
    scoreForHome += 3;
    homeScore.innerText = scoreForHome;
}


function guestIncrement0(){
    scoreForGuest += 1;
    guestScore.innerText = scoreForGuest;
}

function guestIncrement1(){
    scoreForGuest += 3;
    guestScore.innerText = scoreForGuest;
}

function guestIncrement2(){
    scoreForGuest += 3;
    guestScore.innerText = scoreForGuest;
}


