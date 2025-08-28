
export default class Cl_taller{
  constructor(){
    this.cntEstudiante = 0;
    this.cntProfesor = 0;
    this.cntInvitados = 0;
    this.acMontoTotal=0;
  }
  procesarParticipante(p){
    this.acMontoTotal +=           p.montoAPagar();
    if(p.tipo === 1){
      this.cntEstudiante++
    } else if ( p.tipo === 2){
      this.cntProfesor++
    } else 
    this.cntInvitados++
  }
  tipoPartmascuantioso(){
     if(this.cntEstudiante > this.cntProfesor && this.cntEstudiante > this.cntInvitados){
       return "ESTUDIANTE";
     } else if(this.cntProfesor > this.cntInvitados && this.cntProfesor > this.cntEstudiante){
       return "PROFESORES";
     } else if ( this.cntInvitados > this.cntEstudiante && this.cntInvitados > this.cntProfesor){
        return "INVITADOS";
     } else 
     return "Estudiante, Profesores y Invitados ";
  }
  montoTotal(){
    return this.acMontoTotal;
  } 
  impuesto(){
    return this.acMontoTotal*0.3
  }
}