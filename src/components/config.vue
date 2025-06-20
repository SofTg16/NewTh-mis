<template>
  <div>
    <!-- Header -->
    <header class="bg-dark-purple text-white d-flex align-items-center">
      <i class="fas fa-cog me-2"></i>
      <strong>Seu perfil</strong>
    </header> 
    <div>
      <font-awesome-icon icon="user" />
    </div>


    <!-- Main content -->
    <main class="bg-light-purple pt-5 px-4" style="min-height: 85vh;">
      <ul class="list-unstyled fs-5">
        <li class="mb-4 d-flex align-items-center">
          <i class="fas fa-envelope me-3"></i>
          <span>E-mail : fulaninhoo@gmail.com</span>
        </li>
        <li class="mb-4 d-flex align-items-center">
          <i class="fas fa-phone me-3"></i>
          <span>Número de telefone : +55 81 90000-0000</span>
        </li>
        <li class="mb-4 d-flex align-items-center">
          <i class="fas fa-globe me-3"></i>
          <span>Idioma : Português</span>
        </li>
        <li class="mb-4 d-flex align-items-center">
          <i class="fas fa-volume-up me-3"></i>
          <span>Voz</span>
        </li>
        <li class="mb-4 d-flex align-items-center">
          <i class="fas fa-lock me-3"></i>
          <span>Segurança</span>
        </li>
        <li class="mb-4 d-flex align-items-center">
          <i class="fas fa-file-alt me-3"></i>
          <span>Política De Privacidade</span>
        </li>
      </ul>
      <router-link to="Chat" class="btn w-10 Voltar" style="background-color: #2d004d;">
        Voltar
      </router-link>
    </main>
  </div>
</template>

<script setup>
// Nada necessário por enquanto
</script>

<style scoped>
header{
  width: 170vh;
  height: 60px;
}
.bg-dark-purple {
  background-color: #6D4D8C;
}

.bg-light-purple {
  background-color: #B38ACD;
}
.Voltar{
  padding: 8px;
  margin-right: 100%;
  margin-top: 50px;
  color: white;
}
</style>
