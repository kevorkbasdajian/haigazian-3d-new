import * as BABYLON from '@babylonjs/core';
import { Arrow } from './arrow';

export class Photodome extends BABYLON.PhotoDome {
    arrows: Arrow[] = [];
    camera: BABYLON.ArcRotateCamera;
    alphaLimits?: { min: number, max: number };


    constructor(name: string, imageUrl: string, resolution: number = 32, size: number = 1000, scene: BABYLON.Scene, arrows: Arrow[] = [], camera: BABYLON.ArcRotateCamera, alphaLimits?: { min: number, max: number }) {
        super(name, imageUrl, {
            resolution: resolution,
            size: size
        }, scene
        );
        this.setEnabled(false);
        this.camera = camera;
        this.arrows = arrows;
        this.alphaLimits = alphaLimits;
    }

    setArrows(arrows: Arrow[]) {
        this.arrows = arrows;
        this.arrows.forEach(arrow => {
            arrow.parentPhotodome = this;
            arrow.setEnabled(false);
        });
    }

    addArrow(arrowMesh: Arrow) {
        this.arrows.push(arrowMesh);
    }

    showArrows() {
        this.arrows.forEach(arrow => {
            arrow.isVisible = true;
        });
    }

    hideArrows() {
        this.arrows.forEach(arrow => {
            arrow.isVisible = false;
        });
    }

    setEnabled(enabled: boolean) {
        if (enabled) {
            this.arrows.forEach(arrow => {
                arrow.setEnabled(true);
            });
            if (this.alphaLimits) this.limitCameraAlpha(this.alphaLimits);
            else this.removeLimitCameraAlpha();
            super.setEnabled(true);
        }
        else {
            this.arrows.forEach(arrow => {
                arrow.setEnabled(false);
                // destroy gizmo manager
                // arrow.gizmoManager.dispose();
            });
            super.setEnabled(false);
        }
    }

    limitCameraAlpha(alphaLimits: { min: number, max: number }) {
        this.camera.lowerAlphaLimit = alphaLimits.min;
        this.camera.upperAlphaLimit = alphaLimits.max;
    }

    removeLimitCameraAlpha() {
        this.camera.lowerAlphaLimit = null;
        this.camera.upperAlphaLimit = null;
    }

    transitionToPhotodome(targetPhotodome: Photodome, currentPhotodome: Photodome, camera: BABYLON.ArcRotateCamera, scene: BABYLON.Scene) {

        const transitionDuration = 30;

        const targetRadius = 5;

        targetPhotodome.material.alpha = 0;

        const cameraAnimation = new BABYLON.Animation(
            "cameraAnimation",
            "radius",
            transitionDuration,
            BABYLON.Animation.ANIMATIONTYPE_FLOAT,
            BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
        );

        const cameraKeys = [
            { frame: 0, value: camera.radius },
            { frame: transitionDuration, value: targetRadius }
        ];

        cameraAnimation.setKeys(cameraKeys);

        const photodomeAlphaAnimation = new BABYLON.Animation(
            "photodomeAlphaAnimation",
            "alpha",
            transitionDuration,
            BABYLON.Animation.ANIMATIONTYPE_FLOAT,
            BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT
        );

        const photodomeAlphaKeys = [
            { frame: 0, value: targetPhotodome.material.alpha },
            { frame: transitionDuration, value: 1 }
        ];

        photodomeAlphaAnimation.setKeys(photodomeAlphaKeys);

        scene.beginDirectAnimation(camera, [cameraAnimation], 0, transitionDuration, false);
        scene.beginDirectAnimation(targetPhotodome.material, [photodomeAlphaAnimation], 0, transitionDuration, false);

        currentPhotodome.setEnabled(false);
        // scene.registerAfterRender(() => {
        targetPhotodome.setEnabled(true);
        //   scene.unregisterAfterRender(() => { });
        // });
    }
}