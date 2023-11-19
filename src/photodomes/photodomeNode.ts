class PhotodomeNode {
    constructor(
      public id: string,
      public texturePath: string,
      public position: BABYLON.Vector3,
      public transitions: { targetId: string, arrowMesh: BABYLON.Mesh }[] = []
    ) {}
  }

  