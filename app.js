const apjoms1 = document.addEventListener("apjoms");
const currency1 = document.addEventListener("currency")
const button = document.addEventListener("btn")
const output = document.addEventListener("out")

button.addEventListener('click', handleClick);

function handleClick(){

    output.innerHTML = apjoms1.value * currency1;

    if(EUR){
       output.innerHTML
    }

}

const EUR = [
    EUR = 1;
    USD = 1.1140;
    GBP = 0.8456;
]

const USD = [
    EUR = 0.82;
    USD = 1;
    GBP = 0.70;
]

const GBP = [
    EUR = 1.08;
    USD = 1.21;
    GBP = 1;
]