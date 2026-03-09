import { Loader } from './loader';
// import { BigMapScene } from './BigMapScene.ts';
import { MyBabylonScene } from './myBabylonScene.ts';
import { MiniMap } from './photodomes/minimap.ts';
import './style.css';
import * as earcut from 'earcut';

window['earcut'] = earcut;

const loader = new Loader();
loader.showLoader();

const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const miniMapCanvas = document.getElementById('mini-map') as HTMLCanvasElement;

if (canvas) {
  const babylonScene = new MyBabylonScene(canvas);
  // @ts-ignore
  const miniMap = new MiniMap(miniMapCanvas, babylonScene);

  babylonScene.scene.onReadyObservable.addOnce(() => {
    loader.hideLoader();
  }
  );
}


