
let primeiraRegra = document.getElementById('primeira-regra');
let segundaRegra = document.getElementById('segunda-regra');
const caracterEspecial = /[!@#$%^&*()_\.]/;
const useCaracter = ' !@#$%^&*()_.'
function exibirMensagem (texto) {
    primeiraRegra.innerHTML = texto;
    segundaRegra.style.display = 'none'; 
}
function verificaSenha(){
    let senha = document.getElementById('senha-login').value; 
    let quantidadeSenha = senha.length;
    const usuario = document.getElementById("usuario-login").value; 
    
        if (usuario == '') {
            exibirMensagem ('Coloque um usuário valido!') 
            
        }else if (quantidadeSenha <= 8){
                exibirMensagem ('Sua senha tem menos 8 caracteres')
        }
        else if (!caracterEspecial.test(senha)){
            exibirMensagem (`Sua senha não possue um caracter especial, use ${useCaracter}`)

        }
        else {
            exibirMensagem (`<strong>Sua senha foi registrada!</strong>`)
            
        }

}
