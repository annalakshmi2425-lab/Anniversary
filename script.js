const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");
const scene3 = document.getElementById("scene3");
const scene4 = document.getElementById("scene4");

// Scene 1 appears
scene1.style.display = "flex";
scene1.style.animation = "slowFade 1.2s ease forwards";

// Fade out Scene 1
setTimeout(() => {
    scene1.style.animation = "fadeOut 1.2s ease forwards";
}, 1800);

// Show Scene 2
setTimeout(() => {
    scene1.style.display = "none";
    scene2.style.display = "flex";
    scene2.style.animation = "slowFade 1.2s ease forwards";
}, 3000);

// Fade out Scene 2
setTimeout(() => {
    scene2.style.animation = "fadeOut 1.2s ease forwards";
}, 4800);

// Show Scene 3
setTimeout(() => {
    scene2.style.display = "none";
    scene3.style.display = "flex";
    scene3.style.animation = "slowFade 1.2s ease forwards";
}, 6000);

// Envelope Click
function openLetter() {

    document.querySelector(".envelope").style.display = "none";

    const content = document.getElementById("hiddenContent");
    content.style.display = "block";
    content.style.animation = "slowFade 1.5s ease forwards";

    const photos = document.querySelectorAll(".gallery img");

    photos.forEach((photo, index) => {
        setTimeout(() => {
            photo.style.transition = "opacity 1.5s ease";
            photo.style.opacity = "1";
        }, index * 1200);
    });

    // Final scene after 8 seconds
    setTimeout(() => {

        scene3.style.animation = "fadeOut 1.5s ease forwards";

        setTimeout(() => {

            scene3.style.display = "none";
            scene4.style.display = "flex";
            scene4.style.animation = "slowFade 1.5s ease forwards";

        }, 1500);

    }, 120000);
}