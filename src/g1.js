// gsap.to(".red",{
//     x : 1000,
//     rotation : -360,
//     duration : 2,
//     delay : 1
// })
// gsap.from(".blue",{
//     x : 900,
//     rotation : 360,
//     duration : 2,
//     delay : 3
// })
// gsap.to(".green",{
//     x : 800,
//     rotation : -360,
//     duration : 2,
//     delay : 5
// })

// tween - 1  - 18 


let tl = gsap.timeline();
tl.to(".red",{
    x : 500,
    duration : 2,
},1)
tl.from(".blue",{
    x : 500,
    duration : 2,
},2)
tl.to(".green",{
    x : 500,
    duration : 2,
},1)