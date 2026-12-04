export class UserInfo {
    nameElement;
    descriptionElement;
    constructor({ userName, userDescription }) {
        this.nameElement = document.querySelector(`.${userName}`);
        this.descriptionElement = document.querySelector(`.${userDescription}`);
    }
    // devuelve un objeto tipado con información sobre el usuario.
    getUserInfo() {
        return {
            name: this.nameElement.textContent ?? "",
            description: this.descriptionElement.textContent ?? "",
        };
    }
    // consigue la información de usuario de los inputs del popup y actualiza el main
    setUserInfo({ name, description }) {
        this.nameElement.textContent = name;
        this.descriptionElement.textContent = description;
    }
}
