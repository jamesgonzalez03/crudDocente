let personas = []
let editIndex = -1

const form = document.getElementById("formPersona")

form.addEventListener("submit", function(e){

e.preventDefault()

let persona = {

tipoPersona: document.getElementById("tipoPersona").value,
tipoDoc: document.getElementById("tipoDoc").value,
nombre: document.getElementById("nombre").value,
apellido: document.getElementById("apellido").value,
fecha: document.getElementById("fecha").value,
nivel: document.getElementById("nivel").value,
area: document.getElementById("area").value

}

if(editIndex === -1){

personas.push(persona)

}else{

personas[editIndex] = persona
editIndex = -1

}

form.reset()

mostrarPersonas()

})

function mostrarPersonas(){

let tabla = document.getElementById("tablaPersonas")

tabla.innerHTML = ""

personas.forEach((persona,index)=>{

tabla.innerHTML += `

<tr>

<td>${persona.tipoPersona}</td>
<td>${persona.tipoDoc}</td>
<td>${persona.nombre}</td>
<td>${persona.apellido}</td>
<td>${persona.fecha}</td>
<td>${persona.nivel}</td>
<td>${persona.area}</td>

<td>

<button onclick="editar(${index})">Editar</button>
<button onclick="eliminar(${index})">Eliminar</button>

</td>

</tr>

`

})

}

function eliminar(index){

personas.splice(index,1)

mostrarPersonas()

}

function editar(index){

let persona = personas[index]

document.getElementById("tipoPersona").value = persona.tipoPersona
document.getElementById("tipoDoc").value = persona.tipoDoc
document.getElementById("nombre").value = persona.nombre
document.getElementById("apellido").value = persona.apellido
document.getElementById("fecha").value = persona.fecha
document.getElementById("nivel").value = persona.nivel
document.getElementById("area").value = persona.area

editIndex = index

}