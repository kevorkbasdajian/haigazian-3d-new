import { MyBabylonScene } from './../myBabylonScene';
export class MiniMap {
    closeButton: HTMLElement;
    tooltip: HTMLElement;
    minimapWrapper: HTMLElement;
    goToButton: HTMLElement;
    constructor(canvasElement: HTMLCanvasElement, myBabylonScene: MyBabylonScene) {
        this.closeButton = document.getElementById('close')!;
        this.tooltip = document.getElementById('tooltip')!;
        this.minimapWrapper = document.getElementById('minimap-wrapper')!;
        this.goToButton = document.getElementById('go-to-building')!;
        this.minimapWrapper.style.width = '200px';

        this.closeButton.onclick = () => {
            this.toggleMinimap(canvasElement);
        }

        var isHoveredBuilding: boolean = false;
        const ctx = canvasElement.getContext('2d');
        this.drawMap(ctx!, canvasElement);

        canvasElement.addEventListener('mousemove', (event) => {
            const { x, y } = this.normalizeCoordinates(canvasElement, event);
            this.minimapWrapper.style.opacity = '1';
            if (!(this.minimapWrapper.style.width === '200px')) {
                if (x > 582 && x < 604 && y > 290 && y < 385) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/mehagian.png', ctx!, 582, 290);
                    const tooltip = document.getElementById('tooltip')!;
                    tooltip.style.display = 'block';
                }
                else if (x > 603 && x < 702 && y > 258 && y < 286) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/college.png', ctx!, 600, 257);
                }
                else if (x > 359  && x < 441 && y > 436 && y < 508) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/mugar.png', ctx!, 363, 438);
                }
                else if (x > 370  && x < 444 && y > 342 && y < 419) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/aharonian.png', ctx!, 370, 333);
                }
                else if (x > 491  && x < 551 && y > 326 && y < 375) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/philibosian.png', ctx!, 493, 326);
                }
                else if (x > 667  && x < 715 && y > 391 && y < 426) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/heritage.png', ctx!, 670, 390);
                }
                else if (x > 557  && x < 611 && y > 405 && y < 436) {
                    this.drawMap(ctx!, canvasElement);
                    isHoveredBuilding = true;
                    this.drawImage('/dormitory.png', ctx!, 557, 407);
                }
                else {
                    if (isHoveredBuilding) {
                        this.drawMap(ctx!, canvasElement);
                        isHoveredBuilding = false;
                    }
                    const tooltip = document.getElementById('tooltip')!;
                    tooltip.style.display = 'none';
                }
            }
        });

        canvasElement.addEventListener('mouseout', () => {
            if (canvasElement.style.width === '200px') {
                canvasElement.style.opacity = '0.5';
            }
        });

        canvasElement.addEventListener('click', (event) => {
            const { x, y } = this.normalizeCoordinates(canvasElement, event);
            this.toggleMinimap(canvasElement);
            if (!(this.minimapWrapper.style.width === '90%')) {
                if (window.innerWidth > 768) {
                    if (x > 582 && x < 604 && y > 290 && y < 385) {
                        myBabylonScene.photodomes[0].transitionToPhotodome(myBabylonScene.photodomes[3], myBabylonScene.getActivePhotodome(), myBabylonScene.camera, myBabylonScene.scene)
                        isHoveredBuilding = false;
                    }
                }
                else {
                    if (x > 582 && x < 604 && y > 290 && y < 385) {
                        this.tooltip.style.display = 'block';
                        this.tooltip.style.width = "100%";
                        this.tooltip.style.height = "100%";
                    }
                }
            }
        });

        this.goToButton.onclick = () => {
            this.toggleMinimap(canvasElement);
            myBabylonScene.photodomes[0].transitionToPhotodome(myBabylonScene.photodomes[3], myBabylonScene.getActivePhotodome(), myBabylonScene.camera, myBabylonScene.scene)
            isHoveredBuilding = false;
        }
    }

    normalizeCoordinates(canvas: HTMLCanvasElement, event: MouseEvent): { x: number; y: number } {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const normalizedX = (event.clientX - rect.left) * scaleX;
        const normalizedY = (event.clientY - rect.top) * scaleY;
        return { x: normalizedX, y: normalizedY };
    }

    drawImage(imgSrc: string, ctx: CanvasRenderingContext2D, x: number, y: number, opacity: number = 1) {
        const image = new Image();
        image.src = imgSrc;
        image.onload = () => {
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.drawImage(image, x, y);
            ctx.restore();
        };
    }

    drawMap(ctx: CanvasRenderingContext2D, canvasElement: HTMLCanvasElement) {
        const img = new Image();
        img.src = '/map.png';
        img.style.width = '80%';
        img.style.height = '80%';
        img.style.objectFit = 'cover';
        img.style.aspectRatio = '1.7';
        img.onload = () => {
            canvasElement.width = img.naturalWidth;
            canvasElement.height = img.naturalHeight;
            ctx!.drawImage(img, 0, 0, img.width, img.height);
        };
        this.drawImage('/mehagian.png', ctx!, 582, 290, 0.5);
        this.drawImage('/college.png', ctx!, 600, 257, 0.5);
        this.drawImage('/mugar.png', ctx!, 363, 438, 0.5);
        this.drawImage('/aharonian.png', ctx!, 370, 333, 0.5);
        this.drawImage('/philibosian.png', ctx!, 493, 326, 0.5);
        this.drawImage('/heritage.png', ctx!, 670, 390, 0.5);
        this.drawImage('/dormitory.png', ctx!, 557, 407, 0.5);
    }

    toggleMinimap(canvasElement: HTMLCanvasElement) {
        if (this.minimapWrapper.style.width === '200px') {
            if (window.innerWidth > 768) {
                this.minimapWrapper.style.width = '90%';
                this.minimapWrapper.style.right = 'unset';
                this.minimapWrapper.style.bottom = 'unset';
                this.minimapWrapper.style.margin = 'unset';
                this.minimapWrapper.style.left = '50%';
                this.minimapWrapper.style.top = '50%';
                this.minimapWrapper.style.transform = 'translate(-50%, -50%)';
                this.closeButton.style.visibility = 'visible';
            }
            else {
                this.minimapWrapper.style.width = '90%';
                canvasElement.style.width = 'auto';
                this.minimapWrapper.style.height = 'fit-content';
                this.minimapWrapper.style.overflow = 'auto';
                this.minimapWrapper.style.right = 'unset';
                this.minimapWrapper.style.bottom = 'unset';
                this.minimapWrapper.style.margin = 'unset';
                this.minimapWrapper.style.left = '50%';
                this.minimapWrapper.style.top = '50%';
                this.minimapWrapper.style.transform = 'translate(-50%, -50%)';
                this.minimapWrapper.scrollLeft = 400;
                this.closeButton.style.visibility = 'visible';
            }
        }
        else {
            this.minimapWrapper.style.width = '200px';
            canvasElement.style.width = '100%';
            this.minimapWrapper.style.right = '0';
            this.minimapWrapper.style.bottom = '0';
            this.minimapWrapper.style.margin = '50px';
            this.minimapWrapper.style.left = 'unset';
            this.minimapWrapper.style.top = 'unset';
            this.minimapWrapper.style.transform = 'unset';
            this.closeButton.style.visibility = 'hidden';
            this.tooltip.style.display = 'none';
        }
    }
}