// sbse phle timerID initialise kro
// agar function call hua -> to purani timerID ko reset krdo clear  and new Time SET KRDO
// delay complete hone k bdd function ko execute krdo
// agar wapis se req aai to wapis se timerID rest and ........
//  typeOf timerID = undefined 

// Agar aapko flow likhna aata h to aap sb kuch kr loge
// Agar aapko pta h ki ky krna h or kb krna h to hogyi MASTERY

// HAPPY USERS

function meraDebounce (fn, delay){
    let timerID;
    return function(...args){
        clearTimeout(timerID);
        timerID = setTimeout(()=>{
            fn.apply(this, args)
        },delay)
    }
}



function greet(name){
    console.log(`Hello from ${name}`)
}

// greet("AS")


const meraAns = meraDebounce(() => {greet("As")},3000)

console.log(typeof meraAns)

meraAns() // Hello from AS
meraAns() // Hello from AS
meraAns() // Hello from AS
meraAns() // Hello from AS

// ans

meraAns() // Hello from AS
