const fs =require('fs');



fs.readFile("teste.txt", "utf-8", (erro, dados) => {
    if (erro) {
        console.log(erro);

    }
    else{
        console.log(dados);

    }
})



// console.log(process.argv.slice(2) )


const argumetos = process.argv.slice(2);
console.log(argumetos);

fs.writeFile("teste2retorno.txt", argumetos.toString(), "utf-8", (erro) => {
    if (erro) {
            console.log("se vira pra escrever o arquivo");
    }
    else{
        console.log("arquivo escrito com sucesso");
    }
})