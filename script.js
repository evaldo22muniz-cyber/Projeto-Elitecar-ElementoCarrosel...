const carousel = document.getElementById('carousel');
const cards = document.querySelectorAll('.card');

let currentIndex = 0;
const totalCards = cards.length;

// Função para atualizar o carrossel
function updateCarousel() {
  // Remover destaque de todos os cards
  cards.forEach(card => card.classList.remove('active'));

  // Calcular a posição do scroll para centralizar o card atual
  const cardWidth = cards[0].offsetWidth + 30; // largura + gap
  const scrollPosition = cardWidth * currentIndex - (carousel.offsetWidth / 2) + (cardWidth / 2);

  // Adicionar classe ativa ao card do meio
  cards[currentIndex].classList.add('active');

  // Fazer scroll suave para o card central
  carousel.scrollTo({ left: scrollPosition, behavior: 'smooth' });

  // Avançar para o próximo (com looping)
  currentIndex = (currentIndex + 1) % totalCards;
}

// Atualizar a cada 3 segundos
setInterval(updateCarousel, 3000);

// Inicializar o carrossel no primeiro item
updateCarousel();