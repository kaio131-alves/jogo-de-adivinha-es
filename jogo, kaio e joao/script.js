let numerosecreto = math.floor(math.ramdom() * 10) + 1;

function verificar() {
let palpite = document.getElementsByid("imputnumero"). value;
let mensagem = document.getElementById("mensagem");

if (palpite == numeroSecreto) {
mensagem.innerText= "voce acertou";
} else if (palpite <numerosecreto)   {
    mensagem.innerText= "Tente um numero maior!";
} else {
mensagem.innerText= "Tente um numero menor";
}
}