let tarefas = '';
let totalTarefas = 0;
let executador = true;
const separador = '\n';

// referencia HTML
const campoTarefa = document.getElementById("campoTarefa");
const saida = document.getElementById("saida");

// Função de atualizar HTML
function mostrar(mensagem) {
    saida.textContent = mensagem
}

// Adicionar a tarefa
document.getElementById('btnAdicionarTarefas').onclick = adicionarTarefa;

function adicionarTarefa() {
    if (executador == false) {
        mostrar("O programa foi encerrado. Recaregue a pagina!");
        return
    };
    let novaTarefa = campoTarefa.value;

    // validar tarefa VAZIA
    if (novaTarefa == null || novaTarefa == '') {
        mostrar("Por favor ")
        return;
    };

    totalTarefas = totalTarefas + 1;
    tarefas = tarefas + totalTarefas + '-' + novaTarefa + separador;

    campoTarefa.value = '';
    mostrar('Tarefa adicionada com sucesso \n\n' + tarefas);
};

// Listar
document.getElementById('bntListarTarefas').onclick = listarTarefa

function listarTarefa() {
    let mensagem = totalTarefas > 0
        ? "Suas tarefas \n" + tarefas
        : "Nenhuma tarefa cadastrada"
    mostrar(mensagem);
};

// Contar as tarefas
document.getElementById('bntContarTarefas').onclick = contarTarefas

function contarTarefas() {
    let barra = '';
    for (let i = 1; i <= totalTarefas; i++) {
        barra = barra;
    };
    mostrar("Você tem " + totalTarefas + ' tarefa(as) ' + barra)
};

// saida 
document.getElementById('bntSair').onclick = sair

function sair(){
    executando = false
    
    mostrar(
        'Encerrando o programa. Até mais!\n'+
        'Programa Finalizado\n'+
        'Total de tarefas criadas: ' + totalTarefas
    )
    console.log("Programa finalizado!")
    console.log("Tarefas criadas: " + totalTarefas)
}