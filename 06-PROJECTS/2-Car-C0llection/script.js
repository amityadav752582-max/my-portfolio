// SELECT ALL CARS

let cars = document.querySelectorAll(".car-card");


// CAR DETAILS BUTTON

cars.forEach(function(car) {

    let button = document.createElement("button");

    button.innerText = "View Details";

    car.appendChild(button);

    button.addEventListener("click", function() {

        let carName = car.querySelector("h3").innerText;

        alert(
            "Welcome to CAR CONNECTION!\nYou selected: " + carName
        );

    });

});


// SEARCH CARS

let searchInput = document.getElementById("searchInput");

let noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value
        .toLowerCase()
        .replace(/\s/g, "");

    let visibleCars = 0;

    cars.forEach(function(car) {

        let carName = car.querySelector("h3").innerText
            .toLowerCase()
            .replace(/\s/g, "");

        if (carName === searchValue || searchValue === "") {

            car.style.display = "block";
            visibleCars++;

        } else {

            car.style.display = "none";

        }

    });

    if (visibleCars === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

});


// DARK AND LIGHT MODE

let themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeToggle.innerText = "🌙 Dark Mode";

    } else {

        themeToggle.innerText = "☀️ Light Mode";

    }

});


// BACK TO TOP BUTTON

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});