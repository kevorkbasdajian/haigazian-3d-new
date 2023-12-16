import * as BABYLON from 'babylonjs';
// import { StandardMaterial } from 'babylonjs';

export function createAharonianBuilding(scene: BABYLON.Scene): BABYLON.Mesh {
    // Scalling
    const depthScale = 2;
    const widthScale = 2.5;
    const heightScale = 2;
    // const ahLeftWidth = 1;
    const aharonianHeight = 2;
    const ahCenterDepth = 0.7;

    // Materials
    var materialTest = new BABYLON.StandardMaterial("cubeMaterial", scene);
    materialTest.diffuseColor = new BABYLON.Color3(229 / 255, 173 / 255, 88 / 255);

    // Meshes
    var ahCenterLefcube = BABYLON.MeshBuilder.CreateBox("ahCenterLefcube", {
        width: 1.5 * widthScale,
        height: aharonianHeight * heightScale,
        depth: ahCenterDepth * depthScale
    }, scene);
    ahCenterLefcube.position = new BABYLON.Vector3(0.39, 2);
    ahCenterLefcube.material = materialTest;

    // Repeat the process for other mesh creation

    // Create a mesh to group all cubes together
    var aharonianBuilding = new BABYLON.Mesh("aharonianBuilding", scene);
    ahCenterLefcube.parent = aharonianBuilding;

    // Set materials for the group and individual cubes
    aharonianBuilding.material = materialTest;

    return aharonianBuilding;
}
