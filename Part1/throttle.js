// timerID ko sbse phle initialize karo (initially null ya undefined)
// jab function call ho -> check karo timerID null/undefined h kya
// agar timerID null h -> to ek setTimeout set karo jo specific delay k badd function run kare
// delay ke baad function execute ho aur timerID = null krdo
// agar delay khatam hone se pehle dobara req aai -> to ignore kardena
// isse function limited time interval ke baad hi chalega, chahe kitni bhi calls aaye


//   LEADING THROTTLE
function meraThrottle (fn, delay){
    let timerID =  null;
    
    return function(...args){
    if(timerID === null){
        fn.apply(this, args) // immidiately fn run kro
        timerID = setTimeout(() => {
            timerID = null;
        }, delay)
    }
}
}


// trailling THROTTLE

function trailThrottle(fn, delay){
    let timerID2 = null;
    return function(...args){
        if(timerID2 === null){
            timerID2 = setTimeout(() => {
                fn.apply(this, args) // run at the end
                timerID2 = null
            },delay)
        }
    }
}

function greet(name){
    console.log(`Hello from ${name}`)

}


const meraAns = meraThrottle(() => {greet("As")},3000)

console.log("Leading Throttle")
meraAns()

const meraThr =trailThrottle(() => {greet("AS From Trail")}, 5000)
console.log("Trailling Throttle")
meraThr()