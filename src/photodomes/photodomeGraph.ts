class PhotodomeGraph {
    private nodes: Map<string, PhotodomeNode> = new Map();
  
    addPhotodome(id: string, texturePath: string, position: any): void {
      const newPhotodome = new PhotodomeNode(id, texturePath, position);
      this.nodes.set(id, newPhotodome);
    }
  
    addTransition(sourceId: string, targetId: string, arrowMesh: any): void {
      const sourceNode = this.nodes.get(sourceId);
      const targetNode = this.nodes.get(targetId);
  
      if (sourceNode && targetNode) {
        sourceNode.transitions.push({ targetId, arrowMesh });
      }
    }
  
    getPhotodome(id: string): PhotodomeNode | undefined {
      return this.nodes.get(id);
    }
  }