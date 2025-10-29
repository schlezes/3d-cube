/* global
  document
  setTimeout
*/
 // 3d

// rotate 1 revolution
// count 5 seconds
// then reverse

// use callback
// lint is  good

var x = 0;
var document;
var setTimeout;

function rotate() {
    "use strict";
    var r = document.querySelector(".cube");
    if (x === 0) {
        r.style.transform = "rotateY(360deg)";
        r.style.transition = "5s linear";
        x = 1;
        setTimeout(rotate, 5000);
    } else {
        r.style.transform = "rotateY(0deg)";
        r.style.transition = "5s linear";
        x = 0;
        setTimeout(rotate, 5000);
    }
}
rotate();
