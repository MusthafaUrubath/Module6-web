let menu=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menu.onclick=()=>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active')
}

window.scroll=()=>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active')
}
var typed = new Typed('.multiple-text', {
      strings: ['<i>First</i> sentence.', '&amp; a second sentence.'],
      typeSpeed: 50,
    });