const pageBody = document.querySelector("body");

export const openPopup = (popup) => {
    popup.classList.remove("hidden");
    pageBody.classList.add("block-scroll")
};

export const closePopup = (popup) => {
    popup.classList.add("hidden");
    pageBody.classList.remove("block-scroll")
};

export const createPopupOpeners = (buttons, popup) => {
    buttons.forEach(button => {
        button.addEventListener("click", (evt) => {
            evt.preventDefault();
            openPopup(popup);
        });
    });
};

export const createPopupClosers = (popup) => {
    const popupContent = popup.querySelector(".popup__content");
    const popupCloseButton = popup.querySelector(".popup__close");
    popup.addEventListener("click", function(e){
        if (!popupContent.contains(e.target))
            closePopup(popup);
    });
    popupCloseButton.addEventListener("click", () => {
        closePopup(popup);
    });
};

