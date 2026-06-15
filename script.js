const slider = document.querySelector(".page-slider");
const slides = [...document.querySelectorAll(".design-page")];
const pageLinks = [...document.querySelectorAll(".page-nav a")];
const slideButtons = document.querySelectorAll(".slide-button");
const zoomButtons = document.querySelectorAll(".zoom-button");
const zoomValue = document.querySelector(".zoom-value");

let zoom = 1;

const getCurrentSlideIndex = () => {
    const slideWidth = slider.clientWidth;
    return Math.round(slider.scrollLeft / slideWidth);
};

const goToSlide = (index) => {
    const safeIndex = Math.max(0, Math.min(slides.length - 1, index));
    slider.scrollTo({
        left: safeIndex * slider.clientWidth,
        behavior: "smooth"
    });

    pageLinks.forEach((link, linkIndex) => {
        link.classList.toggle("active", linkIndex === safeIndex);
    });
};

const updateZoom = () => {
    document.documentElement.style.setProperty("--zoom", zoom.toFixed(2));
    zoomValue.textContent = `${Math.round(zoom * 100)}%`;
};

const updateActiveLink = () => {
    const currentIndex = getCurrentSlideIndex();

    pageLinks.forEach((link, index) => {
        link.classList.toggle("active", index === currentIndex);
    });
};

slides.forEach((slide) => {
    const image = slide.querySelector("img");

    const setNaturalWidth = () => {
        image.style.setProperty("--natural-width", `${image.naturalWidth}px`);
    };

    if (image.complete) {
        setNaturalWidth();
    } else {
        image.addEventListener("load", setNaturalWidth);
    }
});

pageLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        goToSlide(index);
    });
});

slideButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const direction = Number(button.dataset.direction);
        goToSlide(getCurrentSlideIndex() + direction);
    });
});

zoomButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const amount = Number(button.dataset.zoom);
        zoom = Math.max(0.5, Math.min(1.5, zoom + amount));
        updateZoom();
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        goToSlide(getCurrentSlideIndex() + 1);
    }

    if (event.key === "ArrowLeft") {
        goToSlide(getCurrentSlideIndex() - 1);
    }
});

slider.addEventListener("scroll", () => {
    window.clearTimeout(slider.scrollTimer);
    slider.scrollTimer = window.setTimeout(updateActiveLink, 80);
});

updateActiveLink();
