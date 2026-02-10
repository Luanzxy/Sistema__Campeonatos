<template>
  <section class="championship-container">
    <div class="championship-card">
      <div class="trophy-wrapper">
        <img src="@/assets/Trofeu.png" alt="Troféu" class="trophy-img">
      </div>
      <h1>Campeonato</h1>
      <p>Crie sua competição, acompanhe partidas e acesse a tabela com facilidade.</p>
      <RouterLink to="/tabela" class="primary-button">Entrar</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.championship-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  min-height: 200px;
}

.championship-card {
  background: #caa72b;
  padding: 2.5rem 2rem; 
  text-align: center;
  color: #1d1d1d;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
  border-radius: 8px; 
  width: 100%;
  max-width: 450px;
}

/*controlar o tamanho da imagem */
.trophy-wrapper {
  margin-bottom: 1rem;
  display: flex;
  justify-content: center;
}

.trophy-img {
  height: 60px;
  width: auto;
}


.championship-card h1 {
  font-size: 1.5rem;
  letter-spacing: 0.15em; 
  text-transform: uppercase;
  margin-bottom: 0.75rem;
  font-weight: 700;
}

.championship-card p {
  margin: 0 auto 2rem;
  line-height: 1.6;
  font-size: 1rem;
}

.primary-button {
  background: #1f78c8;
  color: #fdfdfd;
  padding: 0.75rem 2rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.85rem;
  font-weight: 600;
  display: inline-block;
  text-decoration: none;
  transition: background 0.3s ease, transform 0.2s ease;
  border-radius: 4px;
}

.primary-button:hover {
  background: #175f9f;
  transform: translateY(-2px);
}

.primary-button:active {
  transform: translateY(0);
}
</style>