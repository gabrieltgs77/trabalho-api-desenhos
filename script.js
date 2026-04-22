fetch("https://rickandmortyapi.com/api/character")
  .then(resposta => resposta.json())
  .then(dados => {
    const container = document.getElementById("cards");
    const modal = document.getElementById("modal");
    const detalhesPersonagem = document.getElementById("detalhesPersonagem");
    const fecharModal = document.getElementById("fecharModal");

    dados.results.forEach(personagem => {
      const card = document.createElement("div");
      card.classList.add("card");

      const statusTraduzido =
        personagem.status === "Alive"
          ? "Vivo"
          : personagem.status === "Dead"
          ? "Morto"
          : "Desconhecido";

      const generoTraduzido =
        personagem.gender === "Male"
          ? "Masculino"
          : personagem.gender === "Female"
          ? "Feminino"
          : personagem.gender === "Genderless"
          ? "Sem gênero"
          : "Desconhecido";

      const statusCor =
        personagem.status === "Alive"
          ? "lightgreen"
          : personagem.status === "Dead"
          ? "red"
          : "gray";

      card.innerHTML = `
        <h3>${personagem.name}</h3>
        <img src="${personagem.image}" alt="${personagem.name}">
        <p style="color:${statusCor}"><strong>Status:</strong> ${statusTraduzido}</p>
        <p><strong>Espécie:</strong> ${personagem.species}</p>
        <p><strong>Gênero:</strong> ${generoTraduzido}</p>
        <p><strong>Origem:</strong> ${personagem.origin.name}</p>
      `;

      card.addEventListener("click", () => {
        detalhesPersonagem.innerHTML = `
          <h2>${personagem.name}</h2>
          <img src="${personagem.image}" alt="${personagem.name}">
          <p><strong>Status:</strong> ${statusTraduzido}</p>
          <p><strong>Espécie:</strong> ${personagem.species}</p>
          <p><strong>Gênero:</strong> ${generoTraduzido}</p>
          <p><strong>Origem:</strong> ${personagem.origin.name}</p>
          <p><strong>Última localização conhecida:</strong> ${personagem.location.name}</p>
          <p><strong>Tipo:</strong> ${personagem.type ? personagem.type : "Não informado"}</p>
          
        `;

        modal.classList.remove("escondido");
      });

      container.appendChild(card);
    });

    fecharModal.addEventListener("click", () => {
      modal.classList.add("escondido");
    });

    modal.addEventListener("click", (evento) => {
      if (evento.target === modal) {
        modal.classList.add("escondido");
      }
    });
  })
  .catch(erro => {
    console.log("Erro:", erro);
  });