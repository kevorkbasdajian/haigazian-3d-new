export class Loader {
    loaderElement: HTMLElement;

    constructor() {
        const loaderElement = document.getElementById('loader');

        if (!(loaderElement instanceof HTMLElement)) {
            throw new Error('Required loader element was not found in index.html.');
        }

        this.loaderElement = loaderElement;
    }

    showLoader() {
        this.loaderElement.style.display = 'flex';
    }

    hideLoader() {
        this.loaderElement.style.display = 'none';
    }
}
