import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    imageElement;
    captionElement;
    constructor(selector) {
        super(selector);
        this.imageElement = this.element.querySelector(".popup__image");
        this.captionElement = this.element.querySelector(".popup__caption");
    }
    open({ name, link }) {
        this.imageElement.src = link;
        this.imageElement.alt = name;
        this.captionElement.textContent = name;
        super.open();
    }
}
