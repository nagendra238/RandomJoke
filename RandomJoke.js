let jokeTextEl = document.getElementById("jokeText");
let jokeBtnEl = document.getElementById("jokeBtn");

function joke() {
    let options = {
        method: "GET"
    }
    fetch("https://apis.ccbp.in/jokes/random", options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsondata) {
            jokeTextEl.textContent = jsondata.value;
        });

}
jokeBtnEl.addEventListener("click", joke);