export class FormValidator {
    inputSelector;
    submitButtonSelector;
    inactiveButtonClass;
    inputErrorClass;
    errorMessageClass;
    selector;
    form;
    inputList;
    submitButton;
    constructor({ inputSelector, submitButtonSelector, inactiveButtonClass, inputErrorClass, errorMessageClass, }, selector) {
        this.inputSelector = inputSelector;
        this.submitButtonSelector = submitButtonSelector;
        this.inactiveButtonClass = inactiveButtonClass;
        this.inputErrorClass = inputErrorClass;
        this.errorMessageClass = errorMessageClass;
        this.selector = selector;
        this.form = document.querySelector(this.selector);
        this.inputList = this.form.querySelectorAll(this.inputSelector);
        this.submitButton = this.form.querySelector(this.submitButtonSelector);
    }
    // comprobar validez del campo
    verifyInvalidInput() {
        return Array.from(this.inputList).some(function (input) {
            return !input.validity.valid;
        });
    }
    // cambiar el estado del botón Submit
    changeButtonSubmit() {
        if (this.verifyInvalidInput()) {
            this.submitButton.disabled = true;
            this.submitButton.classList.add(this.inactiveButtonClass);
        }
        else {
            this.submitButton.disabled = false;
            this.submitButton.classList.remove(this.inactiveButtonClass);
        }
    }
    // agregar controladores necesarios
    showInputError(inputElement, validationMessage) {
        const spanInputElement = inputElement.form.querySelector(`.${inputElement.id}-input-error`);
        inputElement.classList.add(this.inputErrorClass);
        spanInputElement.textContent = validationMessage;
        spanInputElement.classList.add(this.errorMessageClass);
    }
    hideInputError(inputElement) {
        const spanInputElement = inputElement.form.querySelector(`.${inputElement.id}-input-error`);
        inputElement.classList.remove(this.inputErrorClass);
        spanInputElement.textContent = "";
        spanInputElement.classList.remove(this.errorMessageClass);
    }
    addEvents() {
        this.inputList.forEach((input) => {
            input.addEventListener("input", () => {
                if (!input.validity.valid) {
                    this.showInputError(input, input.validationMessage);
                }
                else {
                    this.hideInputError(input);
                }
                this.changeButtonSubmit();
            });
        });
    }
    // activa la validación del formulario
    enableValidation() {
        this.addEvents();
    }
    // reiniciar el estado del formulario cada vez que el usuario abra un modal
    resetValidation() {
        this.inputList.forEach((input) => {
            this.hideInputError(input);
        });
        this.changeButtonSubmit();
    }
}
