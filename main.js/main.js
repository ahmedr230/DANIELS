document.addEventListener("DOMContentLoaded", function() {
  new Typed("#typed-text", {
    strings: [" Designer", "", " Developer"," Larry Daniels"],
    
    typeSpeed: 80,   
    backSpeed: 50,  
    backDelay: 50, 
    loop: true      
  });
});
console.log(typeof Typed);



window.addEventListener("scroll", function () {
  let navbar = document.getElementById("navbar");
  let aboutSection = document.getElementById("About"); 

  if (window.scrollY >= aboutSection.offsetTop - 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
