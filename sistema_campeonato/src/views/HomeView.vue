<template>
  <section class="hero">
    <div class="hero-text">
      <p class="hero-lead">O jeito mais fácil</p>
      <p class="hero-lead">de criar seu</p>
      <p class="hero-lead hero-lead--highlight">campeonato</p>
      <p class="hero-support">
        Organize partidas, divulgue seus times e mantenha a tabela sempre atualizada em um só
        lugar.
      </p>
    </div>
    <div class="hero-visual" aria-hidden="true">
      <img src="@/assets/image 4.png" alt="Globo decorativo" class="hero-globe-img">
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  align-items: center;
  gap: 3rem;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.hero-lead {
  font-size: 2.4rem;
  font-family:Arial, Helvetica, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #caa72b;
}

.hero-lead--highlight {
  font-size: 2.8rem;
  font-weight: 600;
}

.hero-support {
  margin-top: 1rem;
  font-family:Arial, Helvetica, sans-serif;
  color: #4c4c4c;
  max-width: 380px;
  line-height: 1.5;
}

.hero-visual {
  display: flex;
  justify-content: center;
}

/* Nova estilização para a imagem no Hero */
.hero-globe-img {
  width: 400px; 
  height: auto;
  filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.2));
  animation: float 4s ease-in-out infinite; /* Adicionei uma animação suave */
}

/* Efeito de flutuação para o globo */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

/* Ajuste mobile */
@media (max-width: 768px) {
  .hero {
    text-align: center;
    gap: 2rem;
  }
  .hero-support {
    margin-inline: auto;
  }
  .hero-globe-img {
    width: 160px;
  }
}
</style>