const button = document.querySelector("#button");
const reset = document.querySelector("#reset")
const container = document.querySelector("#container");
const gridsize = 16;

function creategrid(size) {
  container.innerHTML = "";
  const squareSize = 600 / size

for (let i = 0; i < size * size ; i++) {
  
const square = document.createElement ("div");

square.classList.add("grid-square");
square.style.backgroundColor = "skyblue";
square.style.width = squareSize + "px";
square.style.height = squareSize+ "px";


square.addEventListener("mouseover", function () {
  
  
 const r = Math.floor(Math.random() * 256);
 const g = Math.floor(Math.random() * 256);
 const b = Math.floor(Math.random() * 256);
  
  //square.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ",)";
 //both line 25 and line 28 does the same thing 
 
  square.style.backgroundColor = `rgb(${r},${g},${b})`;
 square.dataset.hovered = "true";
});

container.appendChild(square);
}


button.addEventListener("click",  function () {
  
let size = prompt( "input a value between  1 - 100:")

size = Number(size);

if( !isNaN(size) && size > 0 && size <= 100) {
  creategrid(size);
} else {
 alert(" please enter a number between 1 - 100");
}

})

reset.addEventListener("click", function () {
  (container.innerHTML = "")
  creategrid(16);
})
}
creategrid(16);