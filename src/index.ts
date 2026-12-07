// ## import components
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { FormValidator } from "./components/FormValidator.js";
import type { CardData } from "./types/types.js";

// ## import init cards
import { initialCardsList } from "./types/utils/InitialCards.js";

// ## import constants
import { defaultFormConfig } from "./types/utils/constants.js";
import { profileEditionForm, cardAddForm } from "./types/utils/DOMConstants.js";

// # Functions
const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

function createCard(item: CardData): HTMLElement {
  const card = new Card(item, "#card__template", () => {
    imagePopup.open(item);
  });
  return card.generateCard();
}

// # Programa

// ## initialize initial cards in page
const initialCardsListHTML = new Section<CardData>(
  {
    items: initialCardsList,
    renderer: (item) => {
      const cardElement = createCard(item);
      initialCardsListHTML.addItem(cardElement);
    },
  },
  ".cards__list",
);

initialCardsListHTML.renderItems();

// # initialize edit user info
const editProfileBtn = document.querySelector(
  ".profile__edit-button",
) as HTMLButtonElement;

// initialize editprofile form validator
const editProfileFormValidator = new FormValidator(
  defaultFormConfig,
  profileEditionForm,
);
editProfileFormValidator.enableValidation();

// ## crear objeto de datos de ususario y edición de perfil
const userInfo = new UserInfo({
  userName: "profile__title",
  userDescription: "profile__description",
});

// ## crear objeto de popup de formulario para editar perfil
const editionProfilePopup = new PopupWithForm("#edit-popup", (values) => {
  userInfo.setUserInfo({ name: values.name, description: values.description });
});
editionProfilePopup.setEventListeners();

editProfileBtn.addEventListener("click", () => {
  editionProfilePopup.setInputValues(userInfo.getUserInfo());
  editionProfilePopup.open();
  editProfileFormValidator.resetValidation();
});

// initialize add card btn
const addNewCardBtn = document.querySelector(
  ".profile__add-button",
) as HTMLButtonElement;

// initialize add new card
const addCardForm = new PopupWithForm("#new-card-popup", (values) => {
  const newCard = createCard({ name: values["place-name"], link: values.link });
  initialCardsListHTML.addItem(newCard);
});
addCardForm.setEventListeners();

// initialize new card form validator
const addCardFormValidator = new FormValidator(defaultFormConfig, cardAddForm);
addCardFormValidator.enableValidation();

// botón invocar popup formulario para hacer una nueva tarjeta
addNewCardBtn.addEventListener("click", () => {
  addCardForm.open();
  addCardFormValidator.resetValidation();
});
