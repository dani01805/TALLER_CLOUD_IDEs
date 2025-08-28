export default class Cl_participante{
  constructor(cedula,tipo,edad){
    this.cedula = cedula;
    this.tipo = tipo;
    this.edad = edad;
  }
  set cedula(cedula){
    this._cedula =cedula;
  }
  get cedula(){
    return this._cedula;
  }
    set tipo(tipo) {
    this._tipo = +tipo;
  }
  get tipo() {
    return this._tipo;
  }
      set edad(edad) {
      this._edad = edad;
    }
    get edad() {
      return this._edad;
    }
    montoAPagar(){
      if( this.tipo === 1){
        return 10
      } else if (this.tipo === 2){
        return 15
      } else if( this.tipo === 3){
        return 20
      } else 
       return 0
    }
    
}