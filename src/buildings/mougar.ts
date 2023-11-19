import { Scale } from './../scales/scale';
import * as BABYLON from 'babylonjs';


export function createMougarMesh(scene: BABYLON.Scene): BABYLON.Mesh {
    var material = new BABYLON.StandardMaterial("cubeMaterial", scene);
    material.diffuseColor = new BABYLON.Color3(1, 0, 0); // Red color (R, G, B values)

    var Mugar_corners = [ 
        new BABYLON.Vector2(0.04 * Scale , -0.04 * Scale ),
        new BABYLON.Vector2(0, -0.035 * Scale ),
        new BABYLON.Vector2(-0.003 * Scale , -0.06 * Scale ),
        new BABYLON.Vector2(-0.0045 * Scale , -0.06 * Scale ),
        new BABYLON.Vector2(-0.0065 * Scale , -0.08 * Scale ),
        new BABYLON.Vector2(0.036 * Scale , -0.085 * Scale ),
    ];
          
    var Mugar_ = new BABYLON.PolygonMeshBuilder("Mugar_", Mugar_corners, scene);
    var Mugar = Mugar_.build(undefined, 0.04 * Scale);
    Mugar.material = material;
    Mugar.position.y = 0.04 * Scale;
    Mugar.position.x = 4;
    Mugar.position.z = 4;

    // create animations for mugar
    // var animationBox = new BABYLON.Animation("myAnimation", "position.x", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);
    // var keys = [];
    // keys.push({
    //     frame: 0,
    //     value: 4
    // });
    // keys.push({
    //     frame: 100,
    //     value: 0
    // });
    // animationBox.setKeys(keys);
    // Mugar.animations.push(animationBox);
    // scene.beginAnimation(Mugar, 0, 100, true);


    return Mugar;
}
