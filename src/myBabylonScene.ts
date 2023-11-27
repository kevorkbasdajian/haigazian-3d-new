import * as BABYLON from '@babylonjs/core';
import { Photodome } from './photodomes/photodome';
;
import { Arrow } from './photodomes/arrow';


export class MyBabylonScene {
  private engine: BABYLON.Engine;
  private scene: BABYLON.Scene;
  private camera: BABYLON.ArcRotateCamera;
  private light: BABYLON.HemisphericLight;
  public photodomes: Photodome[] = [];

  constructor(canvasElement: HTMLCanvasElement) {
    this.engine = new BABYLON.Engine(canvasElement, true);
    this.scene = new BABYLON.Scene(this.engine);

    // const gizmoManager = new BABYLON.GizmoManager(this.scene);
    // gizmoManager.positionGizmoEnabled = true;

    this.camera = new BABYLON.ArcRotateCamera("Camera", Math.PI / 2, Math.PI / 2, 10, BABYLON.Vector3.Zero(), this.scene);
    this.camera.setTarget(BABYLON.Vector3.Zero());
    this.camera.attachControl(canvasElement, true);

    this.camera.lowerRadiusLimit = this.camera.upperRadiusLimit = this.camera.radius;

    this.camera.setTarget(BABYLON.Vector3.Zero());

    this.camera.angularSensibilityX = 1000;
    this.camera.angularSensibilityY = 1000;
    this.camera.inertia = 0.9;

    this.light = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(0, 1, 0), this.scene);
    this.light.intensity = 0.7;

    this.photodomes.push(new Photodome('number1', 'photodomes/gate-a.jpg', 32, 1000, this.scene,[], this.camera));
    this.photodomes.push(new Photodome('number2', 'photodomes/gate-a-entrance.jpg', 32, 1000, this.scene, [], this.camera));
    this.photodomes.push(new Photodome('testdome2', 'photodomes/gate-a-mid.jpg', 32, 1000, this.scene, [], this.camera));
    this.photodomes.push(new Photodome('testdome3', 'photodomes/meh-entrance.jpg', 32, 1000, this.scene, [], this.camera));
    this.photodomes.push(new Photodome('testdome4', 'photodomes/meh-dorm.jpg', 32, 1000, this.scene, [], this.camera));
    this.photodomes.push(new Photodome('testdome5', 'photodomes/class.jpg', 32, 1000, this.scene, [], this.camera));

    this.photodomes[0].setArrows([
      new Arrow(this.photodomes[1],'arrow1', this.scene, new BABYLON.Vector3(54.406063079833984, -19.257183074951172, 76.37898254394531)),
    ]);
    this.photodomes[1].setArrows([
      new Arrow(this.photodomes[0],'arrow2', this.scene, new BABYLON.Vector3(54.406063079833984, -19.257183074951172, 56.37898254394531)),
  ]);

  console.log("parent photodome", this.photodomes[1].arrows[0].parentPhotodome)

    this.photodomes[0].setEnabled(true);
    this.photodomes[1].setEnabled(false);

    // for (let index = 0; index < this.photodomes.length; index++) {
    //   const arrowMesh = BABYLON.MeshBuilder.CreatePlane(`arrow${1}`, { width: 1, height: 1 }, this.scene);

    //   arrowMesh.position = new BABYLON.Vector3(54.406063079833984, -19.257183074951172, 76.37898254394531);

    //   arrowMesh.scaling = new BABYLON.Vector3(12, 12, 12);
    //   arrowMesh.rotation = new BABYLON.Vector3(Math.PI / 2, -Math.PI / 6, 0);

    //   arrowMesh.isPickable = true;

    //   const arrowMaterial = new BABYLON.StandardMaterial(`arrowMaterial${1}`, this.scene);

    //   arrowMaterial.diffuseTexture = new BABYLON.Texture('/textures/arrowTexture.png', this.scene);

    //   arrowMaterial.diffuseTexture.hasAlpha = true;
    //   arrowMaterial.useAlphaFromDiffuseTexture = true;

    //   arrowMesh.material = arrowMaterial;

    //   let originalScaling = arrowMesh.scaling.clone();
    //   let hoverScaling = originalScaling.scale(1.1);

    //   arrowMesh.animations.push(createScalingAnimation(arrowMesh, hoverScaling));

    //   arrowMesh.animations.push(createScalingAnimation(arrowMesh, originalScaling));
    //   let isPointerOverMesh = false;
    //   this.scene.onPointerObservable.add((pointerInfo) => {
    //     switch (pointerInfo.type) {
    //       case BABYLON.PointerEventTypes.POINTERMOVE:
    //         if (pointerInfo.pickInfo && pointerInfo.pickInfo.hit && pointerInfo.pickInfo.pickedMesh === arrowMesh) {
    //           if (!isPointerOverMesh) {
    //             this.scene.beginAnimation(arrowMesh, 0, 60, false);
    //             isPointerOverMesh = true;
    //           }
    //         } else {
    //           if (isPointerOverMesh) {
    //             this.scene.beginAnimation(arrowMesh, 60, 120, false);
    //             isPointerOverMesh = false;
    //           }
    //         }
    //         break;
    //     }
    //   });

    //   gizmoManager.attachToMesh(arrowMesh);

    //   gizmoManager.gizmos.positionGizmo!.onDragEndObservable.add(() => {
    //     console.log(`Arrow new position: ${arrowMesh.position}`);
    //   });

    //   arrowMesh.actionManager = new BABYLON.ActionManager(this.scene);
    //   arrowMesh.actionManager.registerAction(
    //     new BABYLON.ExecuteCodeAction(
    //       BABYLON.ActionManager.OnPickTrigger,
    //       () => {
    //         transitionToPhotodome(this.photodomes[0 + 1], this.photodomes[0], this.camera, this.scene);
    //         console.log(`Transitioned to photodome at index: ${0 + 1}`);
    //       }
    //     )
    //   );
    // }

    function resizeCanvas(engine:BABYLON.Engine):void {
      canvasElement.width = window.innerWidth;
      canvasElement.height = window.innerHeight;
      engine.resize();
    }

    resizeCanvas(this.engine);

    this.engine.runRenderLoop(() => {
      this.scene.render();
      // console.log("photodome:::", this.photodomes.find(photodome => photodome.isEnabled()))
    });

    window.addEventListener('resize', () => {
      canvasElement.width = window.innerWidth;
      canvasElement.height = window.innerHeight;
      this.engine.resize();
    });
  }

  createArrow(position: BABYLON.Vector3) {
    const arrowMesh = BABYLON.MeshBuilder.CreatePlane(`arrow${1}`, { width: 1, height: 1 }, this.scene);

    arrowMesh.position = position;

    arrowMesh.scaling = new BABYLON.Vector3(12, 12, 12);
    arrowMesh.rotation = new BABYLON.Vector3(Math.PI / 2, -Math.PI / 6, 0);

    arrowMesh.isPickable = true;

    const arrowMaterial = new BABYLON.StandardMaterial(`arrowMaterial${1}`, this.scene);

    arrowMaterial.diffuseTexture = new BABYLON.Texture('/textures/arrowTexture.png', this.scene);

    arrowMaterial.diffuseTexture.hasAlpha = true;
    arrowMaterial.useAlphaFromDiffuseTexture = true;

    arrowMesh.material = arrowMaterial;

    let originalScaling = arrowMesh.scaling.clone();
    let hoverScaling = originalScaling.scale(1.1);

    arrowMesh.animations.push(createScalingAnimation(arrowMesh, hoverScaling));

    arrowMesh.animations.push(createScalingAnimation(arrowMesh, originalScaling));
    let isPointerOverMesh = false;
    this.scene.onPointerObservable.add((pointerInfo) => {
      switch (pointerInfo.type) {
        case BABYLON.PointerEventTypes.POINTERMOVE:
          if (pointerInfo.pickInfo && pointerInfo.pickInfo.hit && pointerInfo.pickInfo.pickedMesh === arrowMesh) {
            if (!isPointerOverMesh) {
              this.scene.beginAnimation(arrowMesh, 0, 60, false);
              isPointerOverMesh = true;
            }
          } else {
            if (isPointerOverMesh) {
              this.scene.beginAnimation(arrowMesh, 60, 120, false);
              isPointerOverMesh = false;
            }
          }
          break;
      }
    });

    // arrowMesh.actionManager = new BABYLON.ActionManager(this.scene);
    // arrowMesh.actionManager.registerAction(
    //   new BABYLON.ExecuteCodeAction(
    //     BABYLON.ActionManager.OnPickTrigger,
    //     () => {
    //       transitionToPhotodome(this.photodomes[index + 1], this.photodomes[index], this.camera, this.scene);
    //       console.log(`Transitioned to photodome at index: ${index + 1}`);
    //     }
    //   )
    // );
  }
}

function transitionToPhotodome(targetPhotodome: any, currentPhotodome: any, camera: BABYLON.ArcRotateCamera, scene: BABYLON.Scene) {
  const transitionDuration = 30;

  const targetAlpha = 0;
  const targetBeta = 1.5;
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
  scene.registerAfterRender(() => {
    targetPhotodome.setEnabled(true);
    scene.unregisterAfterRender(() => { });
  });
}

function createScalingAnimation(mesh: BABYLON.Mesh, scaleTo: BABYLON.Vector3, duration = 60): BABYLON.Animation {
  let scalingAnimation = new BABYLON.Animation("scalingAnimation", "scaling", 60, BABYLON.Animation.ANIMATIONTYPE_VECTOR3, BABYLON.Animation.ANIMATIONLOOPMODE_CONSTANT);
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

