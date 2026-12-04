import type { FormValues } from "../types/types.js";

interface UserInfoSelectors {
  userName: string;
  userDescription: string;
}

export class UserInfo {
  private nameElement: HTMLElement;
  private descriptionElement: HTMLElement;

  constructor({ userName, userDescription }: UserInfoSelectors) {
    this.nameElement = document.querySelector(`.${userName}`) as HTMLElement;
    this.descriptionElement = document.querySelector(
      `.${userDescription}`,
    ) as HTMLElement;
  }

  // devuelve un objeto tipado con información sobre el usuario.
  public getUserInfo(): FormValues {
    return {
      name: this.nameElement.textContent ?? "",
      description: this.descriptionElement.textContent ?? "",
    };
  }

  // consigue la información de usuario de los inputs del popup y actualiza el main
  public setUserInfo({ name, description }: FormValues): void {
    this.nameElement.textContent = name;
    this.descriptionElement.textContent = description;
  }
}
