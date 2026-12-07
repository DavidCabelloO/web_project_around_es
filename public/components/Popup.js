export class Popup {
    selector;
    element;
    constructor(selector) {
        this.selector = selector;
        this.element = document.querySelector(this.selector);
    }
    open(data) {
        this.element.classList.add("popup_is-opened");
        document.addEventListener("keydown", this.handleEscClose);
    }
    close() {
        this.element.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.handleEscClose);
    }
    // almacena la lógica para cerrar el popup al pulsar la tecla Esc (tipa el evento como `KeyboardEvent`)
    handleEscClose = (evt) => {
        if (evt.key === "Escape") {
            this.close();
        }
    };
    // agrega un detector de eventos de click al icono para cerrar el popup y al área sombreada.
    setEventListeners() {
        const closePopupBtn = this.element.querySelector(".popup__close");
        closePopupBtn.addEventListener("click", () => this.close());
        this.element.addEventListener("click", (evt) => {
            if (evt.target === this.element) {
                this.close();
            }
        });
    }
}
