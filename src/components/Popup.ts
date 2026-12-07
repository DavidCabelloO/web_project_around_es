import type { CardData } from "../types/types.js";
export class Popup {
  protected selector: string;
  protected element!: HTMLElement;
  constructor(selector: string) {
    this.selector = selector;
    this.element = document.querySelector(this.selector) as HTMLElement;
  }

  public open(data?: CardData): void {
    this.element.classList.add("popup_is-opened");
    document.addEventListener("keydown", this.handleEscClose);
  }

  public close(): void {
    this.element.classList.remove("popup_is-opened");
    document.removeEventListener("keydown", this.handleEscClose);
  }

  // almacena la lógica para cerrar el popup al pulsar la tecla Esc (tipa el evento como `KeyboardEvent`)
  private handleEscClose = (evt: KeyboardEvent): void => {
    if (evt.key === "Escape") {
      this.close();
    }
  };

  // agrega un detector de eventos de click al icono para cerrar el popup y al área sombreada.
  public setEventListeners(): void {
    const closePopupBtn = this.element.querySelector(
      ".popup__close",
    ) as HTMLButtonElement;
    closePopupBtn.addEventListener("click", () => this.close());

    this.element.addEventListener("click", (evt: MouseEvent) => {
      if (evt.target === this.element) {
        this.close();
      }
    });
  }
}
