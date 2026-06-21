gsap.to(".box",{
    x : 1000,
    duration : 2,
    delay : 1,
    rotate : 360,
    backgroundColor : "blue",
    borderRadius : "50%",
    scale : .4,
    repeat : -1,
    yoyo : true
})

gsap.from(".box1",{
    x : 1000,
    duration : 2,
    delay : 1,
    rotate : 360,
    backgroundColor : "blue",
    borderRadius : "50%",
    scale : .4,
    repeat : -1,
    yoyo : true
})

gsap.from("h1",{
    color : "red",
    opacity : 0,
    duration : 3,
    delay : 1,
    y : 50,
    stagger : 0.1,
    repeat : -1,
    yoyo : true
})
gsap.to(".card1",{
    x : 1000,
    rotate : 360,
    duration : 2,
    delay : 1,
})
gsap.to(".card2",{
    x : 1000,
    rotate : 360,
    duration : 2,
    delay : 3,
})
gsap.to(".card3",{
    x : 1000,
    rotate : 360,
    duration : 2,
    delay : 5,
    scale : 0.5,
    borderRadius : "50%",
})