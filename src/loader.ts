export class Loader {
    loaderElement: HTMLElement;

    constructor() {
        this.loaderElement = document.getElementById('loader')!;
    }

    showLoader() {
        this.loaderElement.style.display = 'flex';
    }

    hideLoader() {
        this.loaderElement.style.display = 'none';
    }
}