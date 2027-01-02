const form = document.querySelector("#join-form");
const stepOne = document.querySelector("#step-one");
const stepTwo = document.querySelector("#step-two");

const nextButton = document.querySelector("#next-button");
const backButton = document.querySelector("#back-button");

nextButton.addEventListener("click", function () {

    if (form.reportValidity()) {
        stepOne.hidden = true;
        stepTwo.hidden = false;

        window.scrollTo(0, 0);
        document.querySelector("#interests").focus();
    }

});

backButton.addEventListener("click", function () {

    stepTwo.hidden = true;
    stepOne.hidden = false;

    window.scrollTo(0, 0);
    nextButton.focus();

});

form.addEventListener("submit", function (event) {

    event.preventDefault();

    document.querySelector("#form-message").textContent =
        "The registration service is not connected yet.";

});