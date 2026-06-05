/* =====================================
   YANTROMITRA
   GALLERY.JS PART 1

   FILTERING
===================================== */

document.addEventListener(
    "DOMContentLoaded",
    initializeGallery
);

function initializeGallery() {

    initializeGalleryFilters();

    initializeLightbox();

}

/* =====================================
   FILTER SYSTEM
===================================== */

function initializeGalleryFilters() {

    const filters =
        document.querySelectorAll(
            ".gallery-filter"
        );

    const items =
        document.querySelectorAll(
            ".gallery-item"
        );

    if (
        !filters.length ||
        !items.length
    ) {
        return;
    }

    filters.forEach(filter => {

        filter.addEventListener(
            "click",
            () => {

                filters.forEach(btn => {

                    btn.classList.remove(
                        "active-filter"
                    );

                });

                filter.classList.add(
                    "active-filter"
                );

                const selectedFilter =
                    filter.dataset.filter;

                items.forEach(item => {

                    const category =
                        item.dataset.category;

                    if (
                        selectedFilter === "all" ||
                        category === selectedFilter
                    ) {

                        item.style.display =
                            "block";

                        item.classList.add(
                            "fade-in"
                        );

                    } else {

                        item.style.display =
                            "none";

                    }

                });

            }
        );

    });

}
/* =====================================
   LIGHTBOX SYSTEM
===================================== */

let galleryImages = [];

let currentImageIndex = 0;

function initializeLightbox() {

    const items =
        document.querySelectorAll(
            ".gallery-item img"
        );

    const lightbox =
        document.getElementById(
            "lightbox"
        );

    const lightboxImage =
        document.getElementById(
            "lightbox-image"
        );

    const closeButton =
        document.getElementById(
            "lightbox-close"
        );

    if (
        !items.length ||
        !lightbox ||
        !lightboxImage
    ) {
        return;
    }

    galleryImages =
        Array.from(items);

    galleryImages.forEach(
        (image, index) => {

            image.addEventListener(
                "click",
                () => {

                    openLightbox(
                        index
                    );

                }
            );

        }
    );

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeLightbox
        );

    }

    lightbox.addEventListener(
        "click",
        (event) => {

            if (
                event.target === lightbox
            ) {

                closeLightbox();

            }

        }
    );

}
/* =====================================
   OPEN
===================================== */

function openLightbox(index) {

    const lightbox =
        document.getElementById(
            "lightbox"
        );

    const lightboxImage =
        document.getElementById(
            "lightbox-image"
        );

    currentImageIndex = index;

    lightboxImage.src =
        galleryImages[index].src;

    lightboxImage.alt =
        galleryImages[index].alt;

    lightbox.classList.remove(
        "hidden"
    );

    document.body.style.overflow =
        "hidden";

}

/* =====================================
   CLOSE
===================================== */

function closeLightbox() {

    const lightbox =
        document.getElementById(
            "lightbox"
        );

    lightbox.classList.add(
        "hidden"
    );

    document.body.style.overflow =
        "";

}

/* =====================================
   NEXT IMAGE
===================================== */

function nextImage() {

    currentImageIndex++;

    if (
        currentImageIndex >=
        galleryImages.length
    ) {

        currentImageIndex = 0;

    }

    updateLightboxImage();

}

/* =====================================
   PREVIOUS IMAGE
===================================== */

function previousImage() {

    currentImageIndex--;

    if (
        currentImageIndex < 0
    ) {

        currentImageIndex =
            galleryImages.length - 1;

    }

    updateLightboxImage();

}

/* =====================================
   UPDATE
===================================== */

function updateLightboxImage() {

    const lightboxImage =
        document.getElementById(
            "lightbox-image"
        );

    lightboxImage.src =
        galleryImages[currentImageIndex].src;

    lightboxImage.alt =
        galleryImages[currentImageIndex].alt;

}

/* =====================================
   KEYBOARD SUPPORT
===================================== */

document.addEventListener(
    "keydown",
    (event) => {

        const lightbox =
            document.getElementById(
                "lightbox"
            );

        if (
            !lightbox ||
            lightbox.classList.contains(
                "hidden"
            )
        ) {
            return;
        }

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowRight") {

            nextImage();

        }

        if (event.key === "ArrowLeft") {

            previousImage();

        }

    }
);

/* =====================================
   TOUCH SUPPORT
===================================== */

let touchStartX = 0;

let touchEndX = 0;

document.addEventListener(
    "touchstart",
    (event) => {

        touchStartX =
            event.changedTouches[0].screenX;

    },
    {
        passive: true
    }
);

document.addEventListener(
    "touchend",
    (event) => {

        touchEndX =
            event.changedTouches[0].screenX;

        handleGallerySwipe();

    },
    {
        passive: true
    }
);

function handleGallerySwipe() {

    const distance =
        touchStartX - touchEndX;

    if (distance > 60) {

        nextImage();

    }

    if (distance < -60) {

        previousImage();

    }

}
