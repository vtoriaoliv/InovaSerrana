document.addEventListener("DOMContentLoaded", () => {

const form = document.getElementById("cadastro");

if(form){

form.addEventListener("submit", (e)=>{

e.preventDefault();

alert("Cadastro realizado com sucesso!");

});

}

});