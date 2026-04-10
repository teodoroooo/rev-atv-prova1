async function adicionarItem() {
  const item = {
    nome: document.getElementById("nome").value
  };

  await fetch("http://localhost:3000/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(item)
  });

  console.log("Item enviado!");
}
