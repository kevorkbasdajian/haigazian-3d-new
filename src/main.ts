import { Loader } from './loader';
// import { BigMapScene } from './BigMapScene.ts';
import { MyBabylonScene } from './myBabylonScene.ts';
import { MiniMap } from './photodomes/minimap.ts';
import './style.css';
import * as earcut from 'earcut';

declare global {
  interface Window {
    earcut: typeof earcut;
  }
}

window.earcut = earcut;

const loader = new Loader();
loader.showLoader();

const canvas = document.getElementById('canvas');
const miniMapCanvas = document.getElementById('mini-map');

if (canvas instanceof HTMLCanvasElement && miniMapCanvas instanceof HTMLCanvasElement) {
  const babylonScene = new MyBabylonScene(canvas);
  new MiniMap(miniMapCanvas, babylonScene);

  babylonScene.scene.onReadyObservable.addOnce(() => {
    loader.hideLoader();
  });
} else {
  throw new Error('Required canvas elements were not found in index.html.');
}
