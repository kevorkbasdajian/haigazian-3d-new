import * as BABYLON from '@babylonjs/core';
import { Photodome } from './photodomes/photodome';
import '@babylonjs/core/Gizmos/positionGizmo';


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

    const gizmoManager = new BABYLON.GizmoManager(this.scene);
    gizmoManager.positionGizmoEnabled = true;

    this.photodome = new Photodome();

    this.camera = new BABYLON.ArcRotateCamera("Camera", Math.PI / 2, Math.PI / 2, 10, BABYLON.Vector3.Zero(), this.scene);
    this.camera.setTarget(BABYLON.Vector3.Zero());
    this.camera.attachControl(canvasElement, true); // Set to true to allow camera control with mouse / touch
    
    // Prevent the camera from going below the horizon (0.1 radians above the bottom)
    this.camera.lowerRadiusLimit = this.camera.upperRadiusLimit = this.camera.radius;

    // Lock the beta angle so the camera doesn't move up or down
    // this.camera.lowerBetaLimit = this.camera.upperBetaLimit = Math.PI/2;
    
    // Lock the camera's target to the center of the PhotoDome
    this.camera.setTarget(BABYLON.Vector3.Zero());
    
    // Optional: Adjust the camera's speed and inertia for a smoother experience
    this.camera.angularSensibilityX = 1000; // Control sensitivity of rotation - lower number is more sensitive
    this.camera.angularSensibilityY = 1000; // Control sensitivity of rotation - lower number is more sensitive
    this.camera.inertia = 0.9; // Adjust the inertia of the camera (0 = no inertia, 1 = full inertia)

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
      for (let index = 0; index < 1; index++) {
        console.log(index);
      
        // Create a plane to serve as the arrow
        const arrowMesh = BABYLON.MeshBuilder.CreatePlane(`arrow${index}`, { width: 1, height: 1 }, this.scene);
      
        // Set the initial position of the arrow within the photodome
        arrowMesh.position = new BABYLON.Vector3(54.406063079833984, -19.257183074951172, 76.37898254394531);
      
        // Scale the arrow as needed
        arrowMesh.scaling = new BABYLON.Vector3(12, 12, 12);
        arrowMesh.rotation= new BABYLON.Vector3(Math.PI/2, -Math.PI/6,0);
      
        // Make the arrow clickable
        arrowMesh.isPickable = true;
      
        // Create a material for the arrow
        const arrowMaterial = new BABYLON.StandardMaterial(`arrowMaterial${index}`, this.scene);
      
        // Set the path to your arrow texture and ensure the texture is loaded correctly
        arrowMaterial.diffuseTexture = new BABYLON.Texture('/public/textures/arrowTexture.png', this.scene);
      
        // If the texture has transparency, enable alpha blending
        arrowMaterial.diffuseTexture.hasAlpha = true;
        arrowMaterial.useAlphaFromDiffuseTexture = true;
      
        // Apply the material to the arrow
        arrowMesh.material = arrowMaterial;

       // Usage
let originalScaling = arrowMesh.scaling.clone();
let hoverScaling = originalScaling.scale(1.1);

// Attach the animation for hover
arrowMesh.animations.push(createScalingAnimation(arrowMesh, hoverScaling));

// Attach the animation for unhover (return to original scale)
arrowMesh.animations.push(createScalingAnimation(arrowMesh, originalScaling));
let isPointerOverMesh = false;
// In your pointer observable
this.scene.onPointerObservable.add((pointerInfo) => {
    switch (pointerInfo.type) {
        case BABYLON.PointerEventTypes.POINTERMOVE:
            if (pointerInfo.pickInfo && pointerInfo.pickInfo.hit && pointerInfo.pickInfo.pickedMesh === arrowMesh) {
                if (!isPointerOverMesh) {
                  console.log("hi");
                    this.scene.beginAnimation(arrowMesh, 0, 60, false);  // Start the hover animation
                    isPointerOverMesh = true;
                }
            } else {
                if (isPointerOverMesh) {
                  console.log("bye");
                    this.scene.beginAnimation(arrowMesh, 60, 120, false);  // Start the unhover animation
                    isPointerOverMesh = false;
                }
            }
            break;
    }
});
      
        // Attach the gizmo to the arrow mesh for positioning
        gizmoManager.attachToMesh(arrowMesh);
      
        // Log the new position of the arrow after it's moved
        gizmoManager.gizmos.positionGizmo!.onDragEndObservable.add(() => {
          console.log(`Arrow new position: ${arrowMesh.position}`);
        });
      
        // Handle the click event on the arrow
        arrowMesh.actionManager = new BABYLON.ActionManager(this.scene);
        arrowMesh.actionManager.registerAction(
          new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnPickTrigger,
            () => {
              transitionToNextPhotodome(this.photodomes[index+1], this.photodomes[index], this.camera, this.scene);
              // Be cautious with modifying 'index' inside a loop
              console.log(`Transitioned to photodome at index: ${index + 1}`);
            }
          )
        );
      }
      
      function resizeCanvas(engine:BABYLON.Engine):void {
        canvasElement.width = window.innerWidth;
        canvasElement.height = window.innerHeight;
        engine.resize();
      }
      
      
  
      resizeCanvas(this.engine);
    this.engine.runRenderLoop(() => {
      this.scene.render();
    });

    window.addEventListener('resize', () => {
      canvasElement.width = window.innerWidth;
      canvasElement.height = window.innerHeight;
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

function createScalingAnimation(mesh: BABYLON.Mesh, scaleTo: BABYLON.Vector3, duration = 60): BABYLON.Animation {
  // Create an animation object
  let scalingAnimation = new BABYLON.Animation("scalingAnimation", "scaling", 60, BABYLON.Animation.ANIMATIONTYPE_VECTOR3, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
console.log("hi");
  // The key frames: start and end
  let keys = []; 
  keys.push({
      frame: 0,
      value: mesh.scaling.clone()
  });
  keys.push({
      frame: duration,
      value: scaleTo
  });

  scalingAnimation.setKeys(keys);

  // Add easing function for smoothness (optional)
  var easingFunction = new BABYLON.CubicEase();
  easingFunction.setEasingMode(BABYLON.EasingFunction.EASINGMODE_EASEINOUT);
  scalingAnimation.setEasingFunction(easingFunction);

  return scalingAnimation;
}

