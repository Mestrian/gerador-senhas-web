//definicoes DOM
const campoSenha = window.document.querySelector("input#senha");
const tamanhoSenha = window.document.querySelector("input#tamanho");
const exibirTamanho = window.document.querySelector("span#valorTamanho");
const gerarSenha = window.document.querySelector("button#gerarSenha"); 
const usarMaisculas = window.document.querySelector("input#maiusculas"); 
const usarMinusculas = window.document.querySelector("input#minusculas");
const usarNums = window.document.querySelector("input#numeros");
const usarSimbols = window.document.querySelector("input#simbolos");
const barraForca = window.document.querySelector("div.barraForca");
const textoForca = window.document.querySelector("span#labelForcaSenha")

//caracteres usados senha
const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const caracteresNums = "0123456789";
const caracteresSimbols = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

//executar ao iniciar
window.doml

//manipular o que ta na tela 
gerarSenha.addEventListener("click", fazerSenha); 

tamanhoSenha.addEventListener("input", () => {
    exibirTamanho.textContent = tamanhoSenha.value; 
})

function fazerSenha() {
    const maiusculas = usarMaisculas.checked; 
    const minusculas = usarMinusculas.checked;
    const nums = usarNums.checked; 
    const simbols = usarSimbols.checked; 
    const tamanho = tamanhoSenha.value;

    if(!maiusculas && !minusculas && !nums && !simbols) {
        alert("Por favor, selecione ao menos 1 tipo de caractere");
        return; 
    }
    
    const novaSenha = criarSenhaAleatoria(
        tamanho,
        maiusculas,
        minusculas,
        nums,
        simbols
    );

    campoSenha.value = novaSenha;
    updateForca(novaSenha); 
}

function criarSenhaAleatoria(tamanho, maiusculas, minusculas, nums, simbols) {
    let caracteres = ""; 

    if(maiusculas) caracteres += letrasMaiusculas; 
    if(minusculas) caracteres += letrasMinusculas; 
    if(nums) caracteres += caracteresNums;
    if(simbols) caracteres += caracteresSimbols; 

    let senha = "";

    for(i = 0; i < tamanho; i++){

        const randomIndex = Math.floor(Math.random()*caracteres.length); 
        senha += caracteres[randomIndex];

    }
    return senha; 
}

function updateForca (senha) { 
    const tamanhoSenha = senha.length;
    const temMaiusculas = /[A-Z]/.test(senha);
    const temMinusculas = /[a-z]/.test(senha);
    const temNums = /[0-9]/.test(senha);
    const temSimbols = /[!@#$%^&*()-_=+[\]{}|;:,.<>?]/.test(senha);

    let forca = 0;

    forca += Math.min(tamanhoSenha * 1.8, 40); 

    if(temMaiusculas) forca += 15;
    if(temMinusculas) forca += 15;
    if(temNums) forca += 15;
    if(temSimbols) forca += 30;

    if(tamanhoSenha < 8){
        forca = math.min(forca, 20);
    }

    const safeForca = Math.max(5, Math.min(100, forca));
    barraForca.style.width = safeForca + "%"; 

    let forcaTexto = "";
    let corBarra = "";

    if (forca < 40) {
        //senha fraca
        corBarra = "#fc8181";
        forcaTexto = "Fraca";
    } else if (forca < 70) {
        //senha media
        corBarra = "#fbd38d";
        forcaTexto = "Média";
    } else {
        //senha forte
        corBarra = "#68d391";
        forcaTexto = "Forte";
    }

    barraForca.style.backgroundColor = corBarra;
    textoForca.textContent = forcaTexto;

}