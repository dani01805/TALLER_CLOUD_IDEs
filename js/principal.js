import Cl_participante from "./Cl_participante.js";
import Cl_taller from "./Cl_taller.js";
let participante1 = new Cl_participante("23111905",1,17)
let participante2 = new Cl_participante("14567890",2,45);
let participante3 = new Cl_participante("16556788",3,18);
let participante4 = new Cl_participante("23456789",1,18)

 let control = new Cl_taller();
control.procesarParticipante(participante1);
 control.procesarParticipante(participante2);
 control.procesarParticipante(participante3);
 control.procesarParticipante(participante4);
 
 let salida= document.getElementById("salida");
 salida.innerHTML = ` 
 <br> monto a pagar por el participante con la cedula ${participante1.cedula} es: ${participante1.montoAPagar()}
 <br> monto a pagar por el participante con la cedula ${participante2.cedula} es: ${participante2.montoAPagar()}
 <br> monto a pagar por el participante con la cedula ${participante3.cedula} es: ${participante3.montoAPagar()}
 <br> monto a pagar por el participante con la cedula ${participante4.cedula} es: ${participante4.montoAPagar()}
<p>
<br> el tipo de participantes mas cuantioso es:${control .tipoPartmascuantioso()}
<br> monto a total  :${control.montoTotal()}
<br> el impuesto que pagan los organizadores  del taller:${control.impuesto()}
 
 `