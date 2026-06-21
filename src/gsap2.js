var tl = gsap.timeline()

tl.from("h2",{
    y : -40,
    opacity : 0,
    duration : 1,
    delay : 1,
})

tl.from("h3",{
    y : -40,
    opacity : 0,
    duration : 1,
    stagger : 0.3
})
tl.from("h1",{
    y : 30,
    opacity : 0,
    duration : 0.5,
    scale : 0.2
})