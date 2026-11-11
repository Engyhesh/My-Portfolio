
const featuredProject = document.querySelector(".featured-project");
const detailsSection = document.getElementById("projectDetails");
const detailsToggle = document.getElementById("detailsToggle");

if (featuredProject && detailsSection && detailsToggle) {
    function toggleProjectDetails() {
        const isOpening = detailsSection.hidden;

        detailsSection.hidden = !isOpening;

        featuredProject.setAttribute("aria-expanded", isOpening);
        detailsToggle.setAttribute("aria-expanded", isOpening);

        detailsToggle.classList.toggle("active", isOpening);

        detailsToggle.innerHTML = isOpening
            ? 'Show Less Details <i class="fa-solid fa-arrow-up"></i>'
            : 'Show More Details <i class="fa-solid fa-arrow-down"></i>';

        if (isOpening) {
            setTimeout(() => {
                detailsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 100);
        }
    }

    featuredProject.addEventListener("click", event => {
        if (event.target.closest("a, button")) {
            return;
        }

        toggleProjectDetails();
    });

    detailsToggle.addEventListener("click", event => {
        event.stopPropagation();
        toggleProjectDetails();
    });

    featuredProject.addEventListener("keydown", event => {
        if (event.target !== featuredProject) {
            return;
        }

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleProjectDetails();
        }
    });
}
