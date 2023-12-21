import { MyBabylonScene } from './../myBabylonScene';
import * as BABYLON from '@babylonjs/core';
import '@babylonjs/core/Gizmos/positionGizmo'
import { Photodome } from './photodome';
export class Arrow extends BABYLON.Mesh {

  // gizmoManager: BABYLON.GizmoManager;
  // rotationGizmo: BABYLON.RotationGizmo;
  // scalingGizmo: BABYLON.ScaleGizmo;
  parentPhotodome?: Photodome;
  photodome: Photodome;
  myBabylonScene?: MyBabylonScene;

  constructor(photodome: Photodome, name: string, scene: BABYLON.Scene, position: BABYLON.Vector3, rotation: BABYLON.Vector3 = new BABYLON.Vector3(Math.PI / 2, -Math.PI / 6, 0), scaling: BABYLON.Vector3 = new BABYLON.Vector3(12, 12, 12), isElevatorArrow: boolean = false, myBabylonScene?: MyBabylonScene) {
    super(name, scene);
    this.myBabylonScene = myBabylonScene;
    this.photodome = photodome;
    const plane = BABYLON.MeshBuilder.CreatePlane(`${name}Plane`, { width: 1, height: 1 }, scene);
    plane.position = position;
    plane.scaling = scaling;
    plane.rotation = rotation;
    plane.isPickable = true;
    const arrowMaterial = new BABYLON.StandardMaterial(`${name}Material`, scene);
    arrowMaterial.diffuseTexture = new BABYLON.Texture('/textures/arrowTexture.png', scene);
    arrowMaterial.diffuseTexture.hasAlpha = true;
    arrowMaterial.useAlphaFromDiffuseTexture = true;
    plane.material = arrowMaterial;
    plane.isVisible = true;
    this.addChild(plane);
    // this.gizmoManager = new BABYLON.GizmoManager(scene);
    // this.rotationGizmo = new BABYLON.RotationGizmo();
    // this.rotationGizmo.attachedMesh = plane;
    // this.gizmoManager.positionGizmoEnabled = true;

    // this.scalingGizmo = new BABYLON.ScaleGizmo();
    // this.scalingGizmo.attachedMesh = plane;
    // this.gizmoManager.scaleGizmoEnabled = true;

    // this.rotationGizmo.attachedMesh.visibility = 1;
    // this.scalingGizmo.attachedMesh.visibility = 1;
    // this.gizmoManager.positionGizmoEnabled = true;
    // this.gizmoManager.attachToMesh(plane);

    let originalScaling = this.scaling.clone();
    let hoverScaling = originalScaling.scale(1.1);

    this.animations.push(createScalingAnimation(this, hoverScaling));

    this.animations.push(createScalingAnimation(this, originalScaling));
    let isPointerOverMesh = false;
    scene.onPointerObservable.add((pointerInfo) => {
      switch (pointerInfo.type) {
        case BABYLON.PointerEventTypes.POINTERMOVE:
          if (pointerInfo.pickInfo && pointerInfo.pickInfo.hit && pointerInfo.pickInfo.pickedMesh === this) {
            if (!isPointerOverMesh) {

              scene.beginAnimation(this, 0, 60, false);
              isPointerOverMesh = true;
            }
          } else {
            if (isPointerOverMesh) {

              scene.beginAnimation(this, 60, 120, false);
              isPointerOverMesh = false;
            }
          }
          break;
      }
    });

    // this.gizmoManager.attachToMesh(plane);

    // this.gizmoManager.gizmos.positionGizmo!.onDragEndObservable.add(() => {
      // console.log(`Arrow new position: ${plane.position} \n Arrow new rotation: ${plane.rotation} \n Arrow new scaling: ${plane.scaling}`);
    // });

    plane.actionManager = new BABYLON.ActionManager(scene);
    plane.actionManager.registerAction(
      new BABYLON.ExecuteCodeAction(
        BABYLON.ActionManager.OnPickTrigger,
        () => {
          if (!isElevatorArrow) {
            this.transitionToPhotodome(photodome, this.parentPhotodome!, photodome.camera, scene);
          }
          else {
            document.getElementById('elevator-interface')!.style.display = 'flex';

            document.getElementById('elevator-1')!.onclick = () => {
              document.getElementById('elevator-interface')!.style.display = 'none';
              this.transitionToPhotodome(myBabylonScene!.photodomes[4], this.parentPhotodome!, photodome.camera, scene);
            }
            document.getElementById('elevator-3')!.onclick = () => {
              document.getElementById('elevator-interface')!.style.display = 'none';
              this.transitionToPhotodome(myBabylonScene!.photodomes[7], this.parentPhotodome!, photodome.camera, scene);
            }
            document.getElementById('elevator-4')!.onclick = () => {
              document.getElementById('elevator-interface')!.style.display = 'none';
              this.transitionToPhotodome(myBabylonScene!.photodomes[8], this.parentPhotodome!, photodome.camera, scene);
            }
          }
        }
      )
    );


    // this.gizmoManager.gizmos.positionGizmo!.onDragEndObservable.add(() => {
      // console.log(`Arrow new position: ${this.position}`);
    // });

  }

  transitionToPhotodome(targetPhotodome: Photodome, currentPhotodome: Photodome, camera: BABYLON.ArcRotateCamera, scene: BABYLON.Scene) {
    console.log("transition functiom")
  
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
    this.myBabylonScene?.photodomes.forEach((photodome) => {
      photodome.setEnabled(false);
    });
    // scene.registerAfterRender(() => {
    targetPhotodome.setEnabled(true);
    //   scene.unregisterAfterRender(() => { });
    // });
  }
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