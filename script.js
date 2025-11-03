function jogar() {
    // Sorteio dos dados do jogador
    var numero_sorteado1 = Math.floor(Math.random() * 6) + 1;
    var numero_sorteado2 = Math.floor(Math.random() * 6) + 1;
    var soma_resultado_jogador = numero_sorteado1 + numero_sorteado2;
    document.getElementById("resultadoJogador").innerHTML = soma_resultado_jogador;
    document.getElementById("foto_dado1").src = "Dados/dado_" + numero_sorteado1 + ".png";
    document.getElementById("foto_dado2").src = "Dados/dado_" + numero_sorteado2 + ".png";

    // Sorteio dos dados da banca
    var numero_sorteadoV1 = Math.floor(Math.random() * 6) + 1;
    var numero_sorteadoV2 = Math.floor(Math.random() * 6) + 1;
    var soma_resultado_banca = numero_sorteadoV1 + numero_sorteadoV2;
    document.getElementById("resultadobanca").innerHTML = soma_resultado_banca;
    document.getElementById("foto_dadoV1").src = "Dados/dadoV_" + numero_sorteadoV1 + ".png";
    document.getElementById("foto_dadoV2").src = "Dados/dadoV_" + numero_sorteadoV2 + ".png";

    // Verifica o vencedor
    setTimeout(function() { //Delay para o resultado sair depois do sorteio
        if (soma_resultado_jogador > soma_resultado_banca) {
            textoResultado = "Vitória do Jogador!"; // Atribui o valor aqui
            alert(textoResultado);
        } else if (soma_resultado_jogador < soma_resultado_banca) {
            textoResultado = "Vitória da Banca!";
            alert(textoResultado);
        } else {
            textoResultado = "Empate!";
            alert(textoResultado);
        }

        //local para adicionar o resultado a lista
        const listaDeResultados = document.getElementById("resultado");
        const novoItem = document.createElement("li");
        novoItem.textContent = textoResultado;
        listaDeResultados.prepend(novoItem);

    }, 500);
}