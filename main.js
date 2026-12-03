class livros {
    constructor(titulo, autor, ano, genero) {
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
        this.genero = genero

    }
    apresentacaoLivro() {
        return `O nome do Livro ${this.titulo} \n
        Quem escreveu esse livro foi ${this.autor} \n
        O ano do livro ${this.ano} \n
        O genero do livro é ${this.genero} `
    }

    alterarGenero(novoGenero) {
        if( novoGenero == ""){
            this.genero = novoGenero
        }else{
            console.log("ERRO");
            
        }
    }

}

let livro1 = new livros("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943, "Literatura Infanto-Juvenil")
let livro2 = new livros("As Aventuras de Alice no País das Maravilhas", "	Charles Lutwidge Dodgson", 1865, "nonsense")
let livro3 = new livros("The Handmaid's Tale", "Margaret Atwood", 1985, "	Romance distópico, ficção científica, ficção especulativa")


console.log(livro1.apresentacaoLivro());
console.log(livro2.apresentacaoLivro());
console.log(livro3.apresentacaoLivro());

class funcionario {
    constructor(nomeFuncionario, cargoFuncionario, salarioFuncionario, horasTrabalhadas) {
        this.nome = nomeFuncionario
        this.cargo = cargoFuncionario
        this.salario = salarioFuncionario
        this.horasTrabalhadas = horasTrabalhadas
    }
    mostrarDados() {
        return `${this.nome} \n
        Cargo: ${this.cargo}
        Salario: ${this.salario}
        Horas de Trabalho: ${this.horasTrabalhadas}`
    }
    aumentarSalario(novoSalario) {
        var novoSalario = (novoSalario / 100)
        var novoSalario = this.salario + (this.salario * novoSalario)

        this.salario = novoSalario
    }

}

let funcionario1 = new funcionario("Hiago", "Operador de Maquina", 2000, "44 hr")
let funcionario2 = new funcionario("Nicolas", "Atendente", 3000, "44 hr")

funcionario1.aumentarSalario(20)
funcionario2.aumentarSalario(20)


console.log(funcionario1.mostrarDados());
console.log(funcionario2.mostrarDados());


class jogo {
    constructor(nome, genero, plantaforma, horasJogadas, nota){
        this.nome = nome
        this.genero = genero
        this.plantaforma = plantaforma
        this.horasJogadas = horasJogadas
        this.nota = nota

    }
    mostrarJogo(){
        return `
        Nome do Jogo: ${this.nome} \n
        Genero do Jogo: ${this.genero} \n
        Plataformas: ${this.plantaforma} \n
        Horas Jogadas: ${this.horasJogadas} \n
        Nota do Jogo: ${this.nota} 

        `
    }
    registrarHoras(horas) {
        this.horasJogadas += horas
        
    }

    avaliarJogo(novaNota){
        if ( novaNota >= 0 && novaNota <= 10 ){
            return `Nota atualizada`
        }else{
            return `Erro`
        }
    }
}

