function showLogin() {
    document.getElementById("loginModal").style.display = "block";
  }
function hideLogin() {
    document.getElementById("loginModal").style.display = "none";
  }
function copyText() {
    var textarea = document.getElementById("translateBox");
    alert("Copied! You can paste it anywhere:");
}
function toggleNav() {
  var nav = document.querySelector(".navbar");
  if (nav.style.display === "block") {
    nav.style.display = "none";
  } else {
    nav.style.display = "block";
  }
}
