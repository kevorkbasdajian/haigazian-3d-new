import * as BABYLON from '@babylonjs/core';
import { Photodome } from './photodomes/photodome';

export class MyBabylonScene {
  private engine: BABYLON.Engine;
  private scene: BABYLON.Scene;
  private camera: BABYLON.ArcRotateCamera;
  private light: BABYLON.HemisphericLight;
  private photodome: Photodome;
  public photodomes: any[] = [];

  constructor(canvasElement: HTMLCanvasElement) {
    this.engine = new BABYLON.Engine(canvasElement, true);
    this.scene = new BABYLON.Scene(this.engine);
    this.photodome = new Photodome();

    this.camera = new BABYLON.ArcRotateCamera('camera1', 0, 0, 30, new BABYLON.Vector3(0, 0, 0), this.scene);
    this.camera.setTarget(BABYLON.Vector3.Zero());
    this.camera.attachControl(canvasElement, false);

    this.light = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(0, 1, 0), this.scene);
    this.light.intensity = 0.7;

    const dome1 = this.photodome.createPhotodome('testdome', 'photodomes/gate-a.jpg', 64, 1000, this.scene);
    dome1.setEnabled(true);
    this.photodomes.push(dome1);

    const dome2 = this.photodome.createPhotodome('testdome1', 'photodomes/gate-a-entrance.jpg', 32, 1000, this.scene);
    dome2.setEnabled(false);
    this.photodomes.push(dome2);

    const dome3 = this.photodome.createPhotodome('testdome2', 'photodomes/gate-a-mid.jpg', 32, 1000, this.scene);
    dome3.setEnabled(false);
    this.photodomes.push(dome3);

    const dome4 = this.photodome.createPhotodome('testdome3', 'photodomes/meh-entrance.jpg', 32, 1000, this.scene);
    dome4.setEnabled(false);
    this.photodomes.push(dome4);

    const dome5 = this.photodome.createPhotodome('testdome4', 'photodomes/meh-dorm.jpg', 32, 1000, this.scene);
    dome5.setEnabled(false);
    this.photodomes.push(dome5);

    const dome6 = this.photodome.createPhotodome('testdome4', 'photodomes/class.jpg', 32, 1000, this.scene);
    dome6.setEnabled(false);
    this.photodomes.push(dome6);

    // this.photodomes.forEach((photodome, index) => {
      for (let index = 0; index < this.photodomes.length; index++) {
        console.log(index)
      const arrowMesh = BABYLON.MeshBuilder.CreatePlane(`arrow${index}`, { width: 1, height: 1 }, this.scene);
      arrowMesh.position = new BABYLON.Vector3(0, 0, 0); // Set the position of the arrow within the photodome
      arrowMesh.scaling = new BABYLON.Vector3(1, 1, 1); // Scale the arrow as needed
      arrowMesh.isPickable = true; // Make the arrow clickable

      // Create a material for the arrow
      const arrowMaterial = new BABYLON.StandardMaterial(`arrowMaterial${index}`, this.scene);
      arrowMaterial.diffuseTexture = new BABYLON.Texture('/textures/arrow-texture.png', this.scene); // Replace with the path to your arrow texture
      arrowMesh.material = arrowMaterial;

      // Handle the click event on the arrow
      arrowMesh.actionManager = new BABYLON.ActionManager(this.scene);
      arrowMesh.actionManager.registerAction(
        new BABYLON.ExecuteCodeAction(
          BABYLON.ActionManager.OnPickTrigger,
          () => {
            transitionToNextPhotodome(this.photodomes[index+1 % this.photodomes.length], this.photodomes[index], this.camera, this.scene);
            index = index + 1 % this.photodomes.length;
            console.log(index)
            console.log(this.photodomes[index])
            
          }
        )
      );
    };

    this.engine.runRenderLoop(() => {
      this.scene.render();
    });

    window.addEventListener('resize', () => {
      this.engine.resize();
    });
  }
}

function transitionToNextPhotodome(targetPhotodome: any, currentPhotodome: any, camera: BABYLON.ArcRotateCamera, scene: BABYLON.Scene) {
  // Define the duration of the transition (in frames)
  const transitionDuration = 30; // Adjust as needed

  // Set the target camera properties
  const targetAlpha = 0;
  const targetBeta = 1.5;
  const targetRadius = 5;

  // Set the target photodome's alpha
  targetPhotodome.material.alpha = 0;

  // Create animations for camera and photodome alpha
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

  // Register animations
  scene.beginDirectAnimation(camera, [cameraAnimation], 0, transitionDuration, false);
  scene.beginDirectAnimation(targetPhotodome.material, [photodomeAlphaAnimation], 0, transitionDuration, false);

  // Disable the current photodome
  currentPhotodome.setEnabled(false);
  // Enable the target photodome after the transition
  scene.registerAfterRender(() => {
    targetPhotodome.setEnabled(true);
    scene.unregisterAfterRender(() => {});
  });
}
