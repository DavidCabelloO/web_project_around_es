import { Popup } from "./Popup.js";
import type { CardData } from "../types/types.js";

export class PopupWithImage extends Popup {
  private imageElement: HTMLImageElement;
  private captionElement: HTMLElement;
  constructor(selector: string) {
    super(selector);
    this.imageElement = this.element.querySelector(
      ".popup__image",
    ) as HTMLImageElement;
    this.captionElement = this.element.querySelector(
      ".popup__caption",
    ) as HTMLElement;
  }

  public open({ name, link }: CardData): void {
    this.imageElement.src = link;
    this.imageElement.alt = name;
    this.captionElement.textContent = name;
    super.open();
  }
}
