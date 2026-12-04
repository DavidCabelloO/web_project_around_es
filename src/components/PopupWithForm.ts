import { Popup } from "./Popup.js";

import type { FormValues } from "../types/types.js";

export type submitHandler = (data: FormValues) => void;

export class PopupWithForm extends Popup {
  private handleFormSubmit: submitHandler;
  private form: HTMLFormElement;
  private inputList!: NodeListOf<HTMLInputElement>;

  constructor(selector: string, handleFormSubmit: submitHandler) {
    super(selector);
    this.handleFormSubmit = handleFormSubmit;
    this.form = this.element.querySelector(".popup__form") as HTMLFormElement;
    this.inputList = this.form.querySelectorAll(
      ".popup__input",
    ) as NodeListOf<HTMLInputElement>;
  }

  public setEventListeners(): void {
    super.setEventListeners();
    this.form.addEventListener("submit", this.handleSubmit);
  }

  public close(): void {
    this.form.reset();
    super.close();
  }

  private handleSubmit = (evt: SubmitEvent): void => {
    evt.preventDefault();
    this.handleFormSubmit(this.getInputValues());
    this.close();
  };

  private getInputValues(): FormValues {
    const formValues: FormValues = {};
    this.inputList.forEach((input) => {
      formValues[input.name] = input.value;
    });
    return formValues;
  }

  public setInputValues(data: FormValues): void {
    this.inputList.forEach((input) => {
      input.value = data[input.name];
    });
  }
}
