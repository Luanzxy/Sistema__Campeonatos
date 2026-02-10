<template>
  <section class="contact">
    <div class="contact-links">
      <div class="contact-card">
        <div class="profile-img-container">
          <img src="@/assets/Winnicius.png" alt="Desenvolvedor" class="profile-img">
        </div>
        <h3 class="name">Winnicius</h3>
        <a href="https://instagram.com/winsilv16" target="_blank" class="instagram-link">
          @winsilv16
        </a>
      </div>

      <div class="contact-card">
        <div class="profile-img-container">
          <img src="@/assets/lulu.jpeg" alt="Desenvolvedor" class="profile-img">
        </div>
        <h3 class="name">Luan Ribeiro</h3>
        <a href="https://instagram.com/luan77n" target="_blank" class="instagram-link">
          @luan77n
        </a>
      </div>
    </div>
    <div class="contact-footer">
      Desenvolvedores
    </div>
  </section>
</template>

<style scoped>
.contact {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  align-items: center;
  justify-content: center;
  text-transform: uppercase;
  padding: 2rem 0;
}

.contact-links {
  display: grid;
  /* Garante que fiquem um ao lado do outro (2 colunas) em telas maiores */
  grid-template-columns: repeat(2, 1fr); 
  gap: 2.5rem;
  width: 100%;
  max-width: 600px;
}

.contact-card {
  background: #d8d8d8;
  padding: 2rem 1rem;
  text-align: center;
  letter-spacing: 0.1em;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.profile-img-container {
  width: 120px;
  height: 120px;
  margin-bottom: 1.5rem;
  overflow: hidden;
  border-radius: 50%; /* Faz a imagem ficar circular */
  border: 3px solid var(--primary-color, #1f78c8);
}

.profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover; 
}

.name {
  font-size: 1rem;
  margin-bottom: 0.5rem;
  color: #333;
}

.instagram-link {
  text-decoration: none;
  color: #1f78c8;
  font-weight: bold;
  font-size: 0.8rem;
  transition: color 0.3s;
}

.instagram-link:hover {
  color: var(--secondary-color, #caa72b);
}

.contact-footer {
  font-size: 1.1rem;
  letter-spacing: 0.2em;
  font-weight: bold;
}

/* Responsividade para celulares */
@media (max-width: 600px) {
  .contact-links {
    grid-template-columns: 1fr; /* Um embaixo do outro no celular */
    padding: 0 2rem;
  }
}
</style>