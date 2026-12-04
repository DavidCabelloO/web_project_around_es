import type { FormConfig } from "../types/types.js";

interface FormValues {
  [key: string]: string;
}

export class FormValidator {
  private inputSelector: string;
  private submitButtonSelector: string;
  private inactiveButtonClass: string;
  private inputErrorClass: string;
  private errorMessageClass: string;
  private selector: string;
  private form: HTMLFormElement;
  private inputList!: NodeListOf<HTMLInputElement>;
  private submitButton: HTMLButtonElement;

  constructor(
    {
      inputSelector,
      submitButtonSelector,
      inactiveButtonClass,
      inputErrorClass,
      errorMessageClass,
    }: FormConfig,
    selector: string,
  ) {
    this.inputSelector = inputSelector;
    this.submitButtonSelector = submitButtonSelector;
    this.inactiveButtonClass = inactiveButtonClass;
    this.inputErrorClass = inputErrorClass;
    this.errorMessageClass = errorMessageClass;
    this.selector = selector;
    this.form = document.querySelector(this.selector) as HTMLFormElement;
    this.inputList = this.form.querySelectorAll(
      this.inputSelector,
    ) as NodeListOf<HTMLInputElement>;
    this.submitButton = this.form.querySelector(
      this.submitButtonSelector,
    ) as HTMLButtonElement;
  }

  // comprobar validez del campo
  private verifyInvalidInput(): boolean {
    return Array.from(this.inputList).some(function (input) {
      return !input.validity.valid;
    });
  }

  // cambiar el estado del botón Submit
  private changeButtonSubmit(): void {
    if (this.verifyInvalidInput()) {
      this.submitButton.disabled = true;
      this.submitButton.classList.add(this.inactiveButtonClass);
    } else {
      this.submitButton.disabled = false;
      this.submitButton.classList.remove(this.inactiveButtonClass);
    }
  }

  // agregar controladores necesarios
  private showInputError(
    inputElement: HTMLInputElement,
    validationMessage: string,
  ): void {
    const spanInputElement = inputElement.form!.querySelector(
      `.${inputElement.id}-input-error`,
    ) as HTMLSpanElement;
    inputElement.classList.add(this.inputErrorClass);
    spanInputElement.textContent = validationMessage;
    spanInputElement.classList.add(this.errorMessageClass);
  }

  private hideInputError(inputElement: HTMLInputElement): void {
    const spanInputElement = inputElement.form!.querySelector(
      `.${inputElement.id}-input-error`,
    ) as HTMLSpanElement;
    inputElement.classList.remove(this.inputErrorClass);
    spanInputElement.textContent = "";
    spanInputElement.classList.remove(this.errorMessageClass);
  }

  private addEvents(): void {
    this.inputList.forEach((input: HTMLInputElement) => {
      input.addEventListener("input", () => {
        if (!input.validity.valid) {
          this.showInputError(input, input.validationMessage);
        } else {
          this.hideInputError(input);
        }
        this.changeButtonSubmit();
      });
    });
  }

  // activa la validación del formulario
  public enableValidation(): void {
    this.addEvents();
  }

  // reiniciar el estado del formulario cada vez que el usuario abra un modal
  public resetValidation(): void {
    this.inputList.forEach((input) => {
      this.hideInputError(input);
    });
    this.changeButtonSubmit();
  }
}
