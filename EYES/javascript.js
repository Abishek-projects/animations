const box = document.querySelector(".monster-box");
const eye = document.querySelector(".eye");
const iris = document.querySelector(".iris");
const pupil = document.querySelector(".pupil");

box.addEventListener("mousemove", (e) => {

    const rect = eye.getBoundingClientRect();

    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height / 2;

    const dx = e.clientX - eyeX;
    const dy = e.clientY - eyeY;

    const angle = Math.atan2(dy, dx);

    // iris movement inside eye
    const irisRadius = 35;

    const irisX = Math.cos(angle) * irisRadius;
    const irisY = Math.sin(angle) * irisRadius;

    iris.style.transform =
        `translate(${irisX}px, ${irisY}px)`;

    // pupil movement inside iris
    const pupilRadius = 12;

    const pupilX = Math.cos(angle) * pupilRadius;
    const pupilY = Math.sin(angle) * pupilRadius;

    pupil.style.transform =
        `translate(${pupilX}px, ${pupilY}px)`;
});

box.addEventListener("mouseleave", () => {

    iris.style.transform = "translate(0px, 0px)";
    pupil.style.transform = "translate(0px, 0px)";
});