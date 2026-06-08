alert("JS Connected");

const themeToggle =
document.querySelector(".theme-toggle");

themeToggle.onclick = function(){

    alert("Theme Button Clicked");

    document.body.classList.toggle("dark-theme");

};