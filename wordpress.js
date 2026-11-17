
const detailsToggles = document.querySelectorAll(".details-toggle");
const projectModals = document.querySelectorAll(".project-modal");

function openModal(modal) {
    if (!modal) return;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeModal(modal) {
    if (!modal) return;

    modal.hidden = true;

    const anyModalOpen = Array.from(projectModals).some(
        currentModal => !currentModal.hidden
    );

    if (!anyModalOpen) {
        document.body.style.overflow = "";
    }
}

detailsToggles.forEach(button => {
    button.addEventListener("click", function () {
        const modalId = this.dataset.modal;
        const modal = document.getElementById(modalId);

        openModal(modal);
    });
});

projectModals.forEach(modal => {
    const modalClose = modal.querySelector(".modal-close");
    const modalOverlay = modal.querySelector(".modal-overlay");

    modalClose.addEventListener("click", function () {
        closeModal(modal);
    });

    modalOverlay.addEventListener("click", function () {
        closeModal(modal);
    });
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        projectModals.forEach(modal => {
            if (!modal.hidden) {
                closeModal(modal);
            }
        });
    }
});
