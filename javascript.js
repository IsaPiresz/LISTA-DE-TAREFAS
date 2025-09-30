<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>Criar uma Lista de Tarefas</h1>

    <input type="text" id="tarefa" placeholder="Nova Tarefa" />
    <button onclick="adiconarTarefa()">Adicionar</button>
    <button onclick="excluirTarefa()">Excluir</button>
    <ol id="lista"></ol>

    <Script>

        function adicionarTarefa()  
        {
            const texto = document.getElementById("tarefa").value;
            const novaTarefa = document.crateElemente("li");
            novoItem.textcontent = texto;
            document.getElementById("lista").appendChild(novaTarefa);
    
    }
    </Script>
</body>
</html>