
const apjoms1 = document.getElementById("apjoms");
const c1 = document.getElementById("currency");
const c2 = document.getElementById("currency2");
const button = document.getElementById("btn");
const output = document.getElementById("out");
const history = document.getElementById("history")

button.addEventListener('click', handleClick);


const euros = {
    EUR: 1,
    USD: 1.1140,
    GBP: 0.8456,
};

const usds = {
    EUR: 0.82,
    USD: 1,
    GBP: 0.70,
};

const gbps = {
    EUR: 1.08,
    USD: 1.21,
    GBP: 1,
};

let historyText = "";

function handleClick() {

    let result = "";
    if (c1.value == "EUR") {
        result = apjoms1.value * euros[c2.value];
    }
    if (c1.value == "USD") {
        result = apjoms1.value * usds[c2.value];
    }
    if (c1.value == "GBP") {
        result = apjoms1.value * gbps[c2.value];
    }

    output.innerHTML = result;

    historyText += result + "<br>";
    history.innerHTML = historyText;
};



