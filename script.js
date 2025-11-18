var tl = gsap.timeline({scrollTrigger:{
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    markers: true,
}})

tl.to("#kf",{
    top: "107%",
    left: "8%"
}, 'logo')
tl.to("#bird",{
    top:"160%",
    left: "25%"
}, 'logo')
tl.to("#logo",{
    width: "15%",
    top:"170%",
    right: "10%",
    rotate:"20deg"
}, 'logo')
tl.to("#leaf",{
    top:"100%",
    rotate: "130deg",
    right: "70%",
}, 'logo')
tl.to("#leaf1",{
    top:"110%",
    rotate: "130deg",
   right: "0%"
}, 'logo')

var tl2 = gsap.timeline({scrollTrigger:{
    trigger: ".three",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    markers: true,
}})
tl2.from("#cocacola",{
    rotate: "-20deg",
    top: "110%",
    left: "-100%",
}, 'ca')
tl2.from(".lemon",{
    rotate: "-90deg",
    left: "-50%",
    top: "110%"
}, 'ca')
tl2.from("#pepsi",{
    rotate: "20deg",
    top: "70%",
    left: "100%",
}, 'ca')
tl2.to("#bird",{
    width:"18%",
    left: "41%",
    top: "200%"
}, 'ca')

tl2.from("#pre",{
    rotate: "20deg",
    top: "70%",
    left: "100%",
}, 'ca')
