import { BigMapScene } from './BigMapScene.ts';
import { MyBabylonScene } from './myBabylonScene.ts';
import './style.css';
import * as earcut from 'earcut';

window['earcut'] = earcut;

const canvas = document.getElementById('canvas') as HTMLCanvasElement;

if (canvas) {
  const babylonScene = new MyBabylonScene(canvas);
}


