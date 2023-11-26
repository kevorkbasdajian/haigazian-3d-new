import * as BABYLON from '@babylonjs/core';
export class Photodome {
    constructor() {}

    createPhotodome(name: string, imageUrl: string, resolution: number = 32, size: number = 1000, scene: any) {
        // Create a photodome
        var photodome = new BABYLON.PhotoDome(
            name,
            imageUrl,
            {
                resolution: resolution,
                size: size
            },
            scene
        );
        return photodome;
    }
}