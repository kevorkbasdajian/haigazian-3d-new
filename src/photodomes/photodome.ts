import * as BABYLON from '@babylonjs/core';
import { Arrow } from './arrow';

export class Photodome extends BABYLON.PhotoDome {
    arrows: Arrow[] = [];
    camera: BABYLON.ArcRotateCamera


    constructor(name: string, imageUrl: string, resolution: number = 32, size: number = 1000, scene: BABYLON.Scene, arrows: Arrow[] = [], camera: BABYLON.ArcRotateCamera) {
        super(name, imageUrl, {
            resolution: resolution,
            size: size
        }, scene
        );
        this.setEnabled(false);
        this.camera = camera;
        this.arrows = arrows;
    }

    setArrows(arrows: Arrow[]) {
        this.arrows = arrows;
        arrows.forEach(arrow => {
            arrow.parentPhotodome = this;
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
                // destroy gizmo manager
                // arrow.gizmoManager.dispose();
            });
            super.setEnabled(true);
        }
        else {
            this.arrows.forEach(arrow => {
                arrow.setEnabled(false);
                // destroy gizmo manager
                arrow.gizmoManager.dispose();
            });
            super.setEnabled(false);
        }
    }
}