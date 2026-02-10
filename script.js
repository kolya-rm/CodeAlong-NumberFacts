const numberInputElement = document.getElementById("number-input");
const factTextElement = document.getElementById("fact-text");

numberInputElement.addEventListener("input", getFactFetch);

function getFactFetch(event) {
  const number = event.target.value;

  fetch("http://numbersapi.com/" + number)
    .then(response => response.text())
    .then(data => {
      if (number !== "") {
        factTextElement.textContent = data;
      }
    })
    .catch(err => console.log(err));
}



