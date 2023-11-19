import { Photodome } from "./photodome.model";

export interface Building {
    name: string;
    mesh: BABYLON.Mesh;

    photodomes: Photodome[];
}