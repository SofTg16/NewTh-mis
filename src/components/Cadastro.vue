<template>
  <div class="cadastro-container">
    <h2>Crie seu cadastro</h2>
    <form @submit.prevent="cadastrar">
      <input type="email" v-model="email" placeholder="Digite aqui seu email" required />
      <input type="text" v-model="cpf" placeholder="Digite aqui seu CPF" required />
      <input type="password" v-model="senha" placeholder="Crie sua senha" required />
      
      <button type="submit" class="btn w-100 rounded-pill" style="background-color: #2d004d; color: white;">
        Cadastre-se
      </button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      cpf: '',
      senha: ''
    };
  },
  methods: {
    cadastrar() {
      console.log('Cadastro realizado!');
      console.log('Email:', this.email);
      console.log('CPF:', this.cpf);
      console.log('Senha:', this.senha);
      alert('Cadastro realizado com sucesso!');
      this.$router.push('/cadastrocon');
    }
  }
};
</script>

<style>
body {
  background-color: #2D004D;
}

h2 {
  font-size: 32px;
  font-weight: bold;
}

.cadastro-container {
  background-color: #6e4c91;
  color: #ffffff;
  padding: 30px;
  border-radius: 15px;
  width: 600px;
  margin: auto;
  margin-top: 80px;
  font-family: sans-serif;
}

input {
  display: block;
  width: 100%;
  margin-bottom: 30px;
  padding: 10px;
  border: 1px solid white;
  border-radius: 20px;
  background-color: #6d4b93;
  outline: none;
}

input::placeholder {
  color: #ddd;
}
</style>
