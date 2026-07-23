function welcome(){ 
alert("welcome to RoelStream");
}

welcome();


function searchVideo() {
    let search = document.getElementById("searchInput").value;
    if (search == "") {
        alert("Please enter a video name!");
    } else {
        alert("Searching for: " + search);
    }
}

function login(){
    alert("Login button clicked");
}

function signup(){
      alert("Signup button clicked");
}

function getStarted() {
    alert("Welcome! Start exploring videos on RoelStream.");
}

function publish() {
    alert("Upload feature is coming soon!");
}
