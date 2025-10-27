const imageSlides = document.querySelectorAll(".imageSlides img");
let slideIndex = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", sildeInitiatilization)
function sildeInitiatilization(){
    if(imageSlides.length > 0){
        imageSlides[slideIndex].classList.add("showSlide");
        intervalId = setInterval(nextSlide, 3000);
    }
}

function slideDisplay(index){
    if(index >= imageSlides.length){ 
        slideIndex = 0;
    } else if (index < 0){
        slideIndex = imageSlides.length - 1;
    }
    imageSlides.forEach(slide => {
        slide.classList.remove("showSlide");
    })
    imageSlides[slideIndex].classList.add("showSlide");
}

function prevSlide(){
    clearInterval(intervalId);
    slideIndex--;
    slideDisplay(slideIndex);
}

function nextSlide(){
    slideIndex++;
    slideDisplay(slideIndex);
}