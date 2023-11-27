import * as BABYLON from '@babylonjs/core';
import '@babylonjs/core/Gizmos/positionGizmo'
import { Photodome } from './photodome';
export class Arrow extends BABYLON.Mesh {

    gizmoManager: BABYLON.GizmoManager;
    parentPhotodome?: Photodome;
    photodome: Photodome;

    constructor(photodome: Photodome, name: string, scene: BABYLON.Scene, position: BABYLON.Vector3, scaling: BABYLON.Vector3 = new BABYLON.Vector3(12, 12, 12), rotation: BABYLON.Vector3 = new BABYLON.Vector3(Math.PI / 2, -Math.PI / 6, 0)) {
        super(name, scene);
        console.log(photodome)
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
        this.gizmoManager = new BABYLON.GizmoManager(scene);
        this.gizmoManager.positionGizmoEnabled = true;

        this.gizmoManager.attachToMesh(plane);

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
                          console.log("///////////////////////////////////////////////////",this.parentPhotodome)

                            scene.beginAnimation(this, 0, 60, false);
                            isPointerOverMesh = true;
                        }
                    } else {
                        if (isPointerOverMesh) {
                          console.log("///////////////////////////////////////////////////",this.parentPhotodome)

                            scene.beginAnimation(this, 60, 120, false);
                            isPointerOverMesh = false;
                        }
                    }
                    break;
            }
        });

        this.gizmoManager.attachToMesh(plane);

        console.log(this.parentPhotodome);

        this.gizmoManager.gizmos.positionGizmo!.onDragEndObservable.add(() => {
            console.log(`Arrow new position: ${this.position}`);
        });

        console.log(this.gizmoManager)

        plane.actionManager = new BABYLON.ActionManager(scene);
        plane.actionManager.registerAction(
            new BABYLON.ExecuteCodeAction(
                BABYLON.ActionManager.OnPickTrigger,
                () => {
                    transitionToPhotodome(photodome, this.parentPhotodome!, photodome.camera, scene);
                    console.log(`Transitioned to photodome at index: ${0 + 1}`);
                    console.log("parent Photodome 11111", this.parentPhotodome)
                    console.log("my photodome:::::", photodome)
                }
            )
        );


        // this.gizmoManager.gizmos.positionGizmo!.onDragEndObservable.add(() => {
        //   console.log(`Arrow new position: ${this.position}`);
        // });

    }

    renderArrow() {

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

  function transitionToPhotodome(targetPhotodome: Photodome, currentPhotodome: Photodome, camera: BABYLON.ArcRotateCamera, scene: BABYLON.Scene) {
    console.log("transition functiom")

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
    // scene.registerAfterRender(() => {
      targetPhotodome.setEnabled(true);
    //   scene.unregisterAfterRender(() => { });
    // });
  }