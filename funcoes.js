const clientes = ["Ricardo", "Laura"];
function ola(nome){
    console.log(`Bem-vindo(a)` + nome);
}

for(clientes of clientes){
    ola(cliente);
}