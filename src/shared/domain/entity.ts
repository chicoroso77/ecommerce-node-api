import { randomUUID } from "crypto";
abstract class Entity<T> {

///////////////////////
//Atributos de Classe//
/////////////////////// 

  private _id: string;

  ///////////////
  //Gets e Sets//
  //////////////

  public get id(): string {
    return this._id;
  }

  private set id(value: string) {
    this._id = value;
  }

    ////////////////
    //Construtor///
    //////////////

   constructor(id?: string) {
    this.id = id ? id : randomUUID();
  }

}