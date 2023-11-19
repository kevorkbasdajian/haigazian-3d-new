export class PhotodomeBuilder {
    private scene: BABYLON.Scene;
    constructor(scene: BABYLON.Scene) {
        this.scene = scene;
    }
    createPhotodome() {
        // Create a photodome
        var photodome = new BABYLON.PhotoDome(
            "testdome",
            "assets/360.jpg",
            {
                resolution: 32,
                size: 1000
            },
            this.scene
        );
        return photodome;
    }
}