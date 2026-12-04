import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    handleFormSubmit;
    form;
    inputList;
    constructor(selector, handleFormSubmit) {
        super(selector);
        this.handleFormSubmit = handleFormSubmit;
        this.form = this.element.querySelector(".popup__form");
        this.inputList = this.form.querySelectorAll(".popup__input");
    }
    setEventListeners() {
        super.setEventListeners();
        this.form.addEventListener("submit", this.handleSubmit);
    }
    close() {
        this.form.reset();
        super.close();
    }
    handleSubmit = (evt) => {
        evt.preventDefault();
        this.handleFormSubmit(this.getInputValues());
        this.close();
    };
    getInputValues() {
        const formValues = {};
        this.inputList.forEach((input) => {
            formValues[input.name] = input.value;
        });
        return formValues;
    }
    setInputValues(data) {
        this.inputList.forEach((input) => {
            input.value = data[input.name];
        });
    }
}
