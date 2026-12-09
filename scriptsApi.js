const quoteElement=document.querySelector("#quote");
const authorElement=document.querySelector("#author");
const button=document.querySelector("#button");



const urlApi ="https://dummyjson.com/quotes/random";


const getQuote = () => {
    fetch(urlApi)
    .then(response => response.json())
    .then(data => {
        quoteElement.textContent = data.quote;
        authorElement.textContent = data.author;
    })
}
getQuote();

button.addEventListener("click", getQuote);

