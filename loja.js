
const express = require("express");  
const app = express();               
app.use(express.json());           
 

let produtos = [
  { id: 1, nome: "bolo", preco: 85 },
  { id: 2, nome: "empadao", preco: 70 },
  { id: 3, nome: "torta", preco: 90 },
];

app.get("/produtos", (req, res) => { 
    produtos.sort((a, b) => b.preco - a.preco); 
console.log("Do mais caro ao mais barato:");
for (let i = 0; i < produtos.length; i++) {
  console.log(produtos[i].nome, "-", produtos[i].preco);
}
})

app.get("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);  
  let posicao = -1;            
  for (let i = 0; i < produtos.length; i++) {   
    if (produtos[i].id === id) {     
      posicao = i;            
      break;                        
    }

  }
  if (posicao !== -1) {       
    res.status(200).json(produtos[posicao]);  
  } else {                  
    res.status(404).json({ mensagem: "Produto não encontrado" });  
  }
});

app.delete("/produtos/:id", (req, res) => {
  let id = Number(req.params.id); 
  let posicao = -1;                
  for (let i = 0; i < produtos.length; i++) { 
    if (produtos[i].id === id) {      
      posicao = i;                 
      break;                       
    }
  }
  if (posicao !== -1) {            
    produtos.splice(posicao, 1);     
    res.status(200).json({ mensagem: "Produto removido" });  
  } else {                          
    res.status(404).json({ mensagem: "Produto não encontrado" });   
  }
});

app.post("/produtos", (req, res) => {
  let novoProduto = {             // monta o produto novo:
    id: proximoId,              // o id quem cria é a API
    nome: req.body.nome,    // o resto vem do JSON enviado (req.body)
    preco: req.body.preco,
  };
  proximoId++;                  // o próximo produto será 4, 5, 6...
  produtos.push(novoProduto);       // coloca o produto no fim do array
res.status(201).json(novoProduto);   // responde 201 (criado) com o produ
});

 


app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000"); 
});
