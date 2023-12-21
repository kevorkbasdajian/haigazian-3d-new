import * as BABYLON from '@babylonjs/core';
import { Photodome } from './photodomes/photodome';
import { Arrow } from './photodomes/arrow';


export class MyBabylonScene {
  private engine: BABYLON.Engine;
  public scene: BABYLON.Scene;
  public camera: BABYLON.ArcRotateCamera;
  private light: BABYLON.HemisphericLight;
  public photodomes: Photodome[] = [];

  constructor(canvasElement: HTMLCanvasElement) {
    this.engine = new BABYLON.Engine(canvasElement, true);
    this.scene = new BABYLON.Scene(this.engine);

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

    // 0
    this.photodomes.push(new Photodome('gate-a', 'photodomes/gate-a.jpg', 32, 1000, this.scene, [], this.camera));
    // 1
    this.photodomes.push(new Photodome('gate-a-entrance', 'photodomes/gate-a-entrance.jpg', 32, 1000, this.scene, [], this.camera, { min: 102.62, max: 105.55 }));
    // 2
    this.photodomes.push(new Photodome('gate-a-mid', 'photodomes/gate-a-mid.jpg', 32, 1000, this.scene, [], this.camera));
    // 3
    this.photodomes.push(new Photodome('meh-entrance', 'photodomes/meh-entrance.jpg', 32, 1000, this.scene, [], this.camera));
    // 4
    this.photodomes.push(new Photodome('meh-elevator', 'photodomes/meh-elevator.jpg', 32, 1000, this.scene, [], this.camera));
    // 5
    this.photodomes.push(new Photodome('meh-dorm', 'photodomes/meh-dorm.jpg', 32, 1000, this.scene, [], this.camera));
    // 6
    this.photodomes.push(new Photodome('class', 'photodomes/class.jpg', 32, 1000, this.scene, [], this.camera));
    // 7
    this.photodomes.push(new Photodome('floor-3', 'photodomes/floor-3.jpg', 32, 1000, this.scene, [], this.camera));
    // 8
    this.photodomes.push(new Photodome('floor-4', 'photodomes/floor-4.jpg', 32, 1000, this.scene, [], this.camera));
    // 9
    this.photodomes.push(new Photodome('big-class', 'photodomes/big-class.jpg', 32, 1000, this.scene, [], this.camera));
    // 10
    this.photodomes.push(new Photodome('lab', 'photodomes/lab.jpg', 32, 1000, this.scene, [], this.camera));

    this.photodomes[0].setArrows([
      new Arrow(this.photodomes[1], 'arrow1', this.scene, new BABYLON.Vector3(54.406063079833984, -19.257183074951172, 76.37898254394531)),
    ]);
    this.photodomes[1].setArrows([
      new Arrow(this.photodomes[2], 'arrow2', this.scene, new BABYLON.Vector3(64.81813049316406, -56.26911926269531, 126.04837036132812), new BABYLON.Vector3(1.2648031992770705, 0.8059545413085955, 0.0000016038109539238699), new BABYLON.Vector3(23.3705562677111, 23.37054362050107, 23.370543523972668)),
      new Arrow(this.photodomes[0], 'arrow7', this.scene, new BABYLON.Vector3(97.1642837524414, -57.967262268066406, -81.24262237548828), new BABYLON.Vector3(1.485348386582782, -1.824346379182059, 0.4857516943386176), new BABYLON.Vector3(24.037364209013035, 24.037370710275464, 24.037354729714494)),
    ]);
    this.photodomes[2].setArrows([
      new Arrow(this.photodomes[1], 'arrow3', this.scene, new BABYLON.Vector3(-37.31660079956055, -19.257183074951172, 26.35892105102539), new BABYLON.Vector3(1.3888173366065253, -0.862621671327164, 0.0000010124724638309486), new BABYLON.Vector3(11.9999979619968, 11.999997975649451, 12.00000261461481)),
      new Arrow(this.photodomes[3], 'arrow8', this.scene, new BABYLON.Vector3(87.01104736328125, -50.64949035644531, -191.62863159179688), new BABYLON.Vector3(1.1445815905698833, 2.764488215196109, 0.027874047707527307), new BABYLON.Vector3(32.29818085624769, 32.298225174846294, 32.29822311700836))
    ]);
    this.photodomes[3].setArrows([
      new Arrow(this.photodomes[2], 'arrow9', this.scene, new BABYLON.Vector3(-21.72237777709961, -15.498964309692383, 23.973194122314453), new BABYLON.Vector3(1.5707963267948966, -0.796160030616111, 0), new BABYLON.Vector3(12.000004498157628, 12.000004498157628, 12.000004498157628)),
      new Arrow(this.photodomes[4], 'arrow12', this.scene, new BABYLON.Vector3(66.82201385498047, -20.38254737854004, -22.809255599975586), new BABYLON.Vector3(1.313850744320342, 2.1727028196342135, 7.175363332726042e-7), new BABYLON.Vector3(16.069811586326367, 16.069810172371756, 16.06981225408003)),
      new Arrow(this.photodomes[5], 'arrow4', this.scene, new BABYLON.Vector3(-6.408901691436768, -8.988051414489746, -22.534748077392578), new BABYLON.Vector3(1.5707963267948966, 3.5324831595371107, 0), new BABYLON.Vector3(7.363778930272988, 7.363778930272988, 7.3637824058532715)),
    ]);
    this.photodomes[4].setArrows([
      new Arrow(this.photodomes[3], 'arrow13', this.scene, new BABYLON.Vector3(4.898881435394287, -17.075912475585938, 22.569049835205078), new BABYLON.Vector3(1.5707963267948966, 0.18916760912852745, 0), new BABYLON.Vector3(8.006915955919512, 8.006915955919512, 8.006932258605957)),
      new Arrow(this.photodomes[6], 'arrow14', this.scene, new BABYLON.Vector3(24.933374404907227, -9.223549842834473, -13.962760925292969), new BABYLON.Vector3(1.3297926058780978, 2.6751248943218124, 0.0000015178161716221946), new BABYLON.Vector3(8.474174385822817, 8.474173423461625, 8.474181235590647), true, this),
    ]);
    this.photodomes[5].setArrows([
      new Arrow(this.photodomes[3], 'arrow5', this.scene, new BABYLON.Vector3(19.80437660217285, -74.85375213623047, -166.18345642089844), new BABYLON.Vector3(1.5707963267948966, 2.902614308700731, 0), new BABYLON.Vector3(29.626331770021455, 29.626331770021455, 29.626352310180664)),
    ]);
    this.photodomes[6].setArrows([
      new Arrow(this.photodomes[0], 'arrow6', this.scene, new BABYLON.Vector3(14.406063079833984, -19.257183074951172, 56.37898254394531)),
      new Arrow(this.photodomes[4], 'arrow11', this.scene, new BABYLON.Vector3(34.406063079833984, -19.257183074951172, 56.37898254394531)),
    ]);
    this.photodomes[7].setArrows([
      new Arrow(this.photodomes[8], 'arrow15', this.scene, new BABYLON.Vector3(-40.18410873413086, -19.256999969482422, 14.188596725463867), new BABYLON.Vector3(1.5707963267948966, -0.5235987797632005, 0), new BABYLON.Vector3(11.999999631989372, 11.999999631989372, 12), true, this),
      new Arrow(this.photodomes[9], 'arrow16', this.scene, new BABYLON.Vector3(-0.000, -19.257, 56.378)),
    ]);
    this.photodomes[8].setArrows([
      new Arrow(this.photodomes[7], 'arrow17', this.scene, new BABYLON.Vector3(29.30385398864746, -11.822147369384766, -6.55106258392334), new BABYLON.Vector3(1.5132508931215465, 2.0611906903856116, 0.00000914334593252453), new BABYLON.Vector3(10.645557087923901, 10.645557087923901, 10.645544052124023), true, this),
      new Arrow(this.photodomes[10], 'arrow18', this.scene, new BABYLON.Vector3(40.814109802246094, -18.462974548339844, 66.01204681396484), new BABYLON.Vector3(1.4420701096643247, 0.7101553006040421, -0.000009458432630726521), new BABYLON.Vector3(13.29537326644876, 13.295373954518372, 13.295369663073487)),
    ]);
    this.photodomes[9].setArrows([
      new Arrow(this.photodomes[7], 'arrow19', this.scene, new BABYLON.Vector3(17.801891326904297, -20.250673294067383, -51.163421630859375), new BABYLON.Vector3(1.3600619681656345, 2.7994722871049302, 0.22385593344845323), new BABYLON.Vector3(11.99998557088536, 11.99997977789082, 11.999993784562692)),
    ]);
    this.photodomes[10].setArrows([
      new Arrow(this.photodomes[8], 'arrow20', this.scene, new BABYLON.Vector3(57.40132141113281, -34.32608413696289, 75.59022521972656), new BABYLON.Vector3(1.5707963267948966, 0.3915617342804109, 0), new BABYLON.Vector3(15.467507981066275, 15.467507981066275, 15.467516899108887)),
    ]);

    this.photodomes[0].setEnabled(true);

    function resizeCanvas(engine: BABYLON.Engine): void {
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

  public getActivePhotodome(): Photodome {
    return this.photodomes.find(photodome => photodome.isEnabled())!;
  }
}

// @ts-ignore
function transitionToPhotodome(targetPhotodome: any, currentPhotodome: any, camera: BABYLON.ArcRotateCamera, scene: BABYLON.Scene) {
  const transitionDuration = 30;

  // @ts-ignore
  const targetAlpha = 0;
  // @ts-ignore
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

