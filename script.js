const reviews = [
    {
      fonte: "The Guardian",
      texto: "Uma história atemporal que encanta crianças e emociona adultos com suas metáforas profundas."
    },
    {
      fonte: "Folha de S.Paulo",
      texto: "Obra-prima sobre o que realmente importa na vida – um clássico indispensável."
    },
    {
      fonte: "New York Times",
      texto: "Simples, tocante e universal. O Pequeno Príncipe é uma lição de humanidade."
    }
  ];
  
  const container = document.getElementById("reviews-container");
  
  reviews.forEach(review => {
    const div = document.createElement("div");
    div.className = "review";
    div.innerHTML = `<blockquote>"${review.texto}"</blockquote><p><em>- ${review.fonte}</em></p>`;
    container.appendChild(div);
  });
  