var ip = `M 10 100 Q 500 100 490 100`
var fp = `M 10 100 Q 500 100 490 100`

let box = document.querySelector(".box");

box.addEventListener("mousemove",function(e){
    console.log(e);
})

box.addEventListener("mouseleave",function(e){
    console.log("leave");
})

