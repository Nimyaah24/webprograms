
// X wrking
// id calling
let hamburger= document.getElementById("hamburger");
let navMenu= document.getElementById("navMenu");

hamburger.addEventListener("click", ()=>{
    // activeine wrk chykan classlistilki activeine viliknu
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active");
});