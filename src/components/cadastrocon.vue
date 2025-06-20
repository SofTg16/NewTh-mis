<template>
<div class="container">
    <div class="check-icon">✅</div>
    <h1>Cadastro Concluído!</h1>
    <p>Seu cadastro foi realizado com sucesso.</p>
    <router-link to="Chat" class="btn w-100 rounded-pill" @click="voltar" style="background-color: #2d004d;">
      Ir para o chat
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'CadastroConcluido',
  methods: {
    voltar() {
      alert('Indo para o chat...');
    },
  },
};
</script>

<style>

.container {
  max-width: 400px;
  margin: 100px auto;
  text-align: center;
  font-family: 'Segoe UI', sans-serif;
  padding: 20px;
  border-radius: 10px;
  background-color: #6d4b93; 
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.check-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

h1 {
  font-size: 24px;
  color:  #ffffff; 
  margin-bottom: 10px;
}

p {
  font-size: 16px;
  color: #ffffff;
  margin-bottom: 30px;
}

/* button {
  padding: 10px 20px;
  font-size: 16px;
  background-color:  #25013e; 
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s ease-in-out;
}

button:hover {
  background-color: #380063;
    border-color: #ffffff;
} */
</style>