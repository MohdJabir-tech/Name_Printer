let btn = document.createElement('button');
let body = document.querySelector('body');
btn.innerText = 'Register Now!';
body.append(btn);

btn.addEventListener('click', function(){
    let red = Math.floor(Math.random()*255);
    let green = Math.floor(Math.random()*255);
    let blue = Math.floor(Math.random()*255);

    let final = `rgb(${red},${green},${blue})`;

    btn.style.backgroundColor = final;

});

let inp = document.querySelector('input');
let h2 = document.querySelector('h2');

inp.addEventListener('input', function(){
   h2.innerText = inp.value;
});