export interface CardData {
  name: string;
  link: string;
}

export interface FormConfig {
  inputSelector: string;
  submitButtonSelector: string;
  inactiveButtonClass: string;
  inputErrorClass: string;
  errorMessageClass: string;
}

export interface FormValues {
  [key: string]: string;
}
