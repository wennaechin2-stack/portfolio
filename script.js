
let image = [
    "i1.png",
    "11.png",
    "14.png",
    "12.png",
    "13.png"
];

let currentSlide = 0;


let heroBackground = document.getElementById("hero-background");

let nextButton = document.getElementById("next-slide");

let prevButton = document.getElementById("prev-slide");

let slideNumber = document.getElementById("slide-number");

let progressFill = document.getElementById("progress-fill");


for (let i = 0; i < image.length; i++) {

    let newSlide = document.createElement("div");

    newSlide.classList.add("hero-slide");

    if (i == 0) {
        newSlide.classList.add("active");
    }

    newSlide.style.backgroundImage = "url('" + image[i] + "')";

    heroBackground.appendChild(newSlide);

}

let slides = document.querySelectorAll(".hero-slide");


// UPDATE SLIDE DISPLAY

let updateSlide = {

    handleEvent(event) {


        slides[currentSlide].classList.remove("active");



        if (event.currentTarget.id == "next-slide") {

            currentSlide++;

            if (currentSlide >= image.length) {
                currentSlide = 0;
            }

        }

        else if (event.currentTarget.id == "prev-slide") {

            currentSlide--;

            if (currentSlide < 0) {
                currentSlide = image.length - 1;
            }

        }


        slides[currentSlide].classList.add("active");

        slideNumber.textContent = "0" + (currentSlide + 1);

        progressFill.style.width =
            ((currentSlide + 1) / image.length * 100) + "%";

    }

};



nextButton.addEventListener("click", updateSlide);

prevButton.addEventListener("click", updateSlide);



slideNumber.textContent = "01";

progressFill.style.width = (1 / image.length * 100) + "%";



let skillCards = document.querySelectorAll(".skill-card");

let skillBars = document.querySelectorAll(".skill-progress");


for (let i = 0; i < skillCards.length; i++) {

    let percentage = skillBars[i].getAttribute("data-progress");

    skillCards[i].style.setProperty(
        "--skill-level",
        percentage + "%"
    );

}
