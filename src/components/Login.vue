<template>
  <main class="main-container">
    <form @submit.prevent="dados">
      <div class="login-box">
        <strong class="title">Login</strong>
        <p class="subtitle">Digite seus dados de acesso abaixo.</p>
        <div class="form-group">
          <input type="text" placeholder="CPF*" class="form-input" v-model="cpf" />
          <input type="password" placeholder="Senha*" class="form-input" v-model="senha" />
        </div>
        <a class="link-forgot" href="#">Esqueceu sua senha?</a>
        <button type="submit" class="btn w-100 rounded-pill" style="background-color: #2d004d;">
          LOGIN
        </button>
        <p class="link-register">
          Novo aqui? <a href="#" @click.prevent="irParaCadastro">Cadastre-se</a>
        </p>
      </div>
    </form>
  </main>
</template>

<script>
export default {
  data() {
    return {
      nome: '',
      nomeSalvo: '',
      cpf: '',
      senha: ''
    };
  },
  mounted() {
    const nomeStorage = localStorage.getItem('nome');
    if (nomeStorage) {
      this.nomeSalvo = nomeStorage;
    }
  },
  methods: {
    salvarLogin() {
      localStorage.setItem('cpf', this.cpf);
    },
    dados() {
      if (this.cpf.trim() === '' || this.senha.trim() === '') {
        alert('Por favor, preencha o CPF e a Senha.');
        return;
      }

      const salvar = confirm('Deseja salvar esse login?');
      if (salvar) {
        this.salvarLogin();
      }

      console.log('CPF:', this.cpf);
      console.log('Senha:', this.senha);

      this.$router.push('/cadastrocon');
    },
    irParaCadastro() {
      this.$router.push('/Cadastro');
    }
  }
};
</script>

<style>
body {
  background-color: #2d004d !important;
}

.main-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.login-box {
  background-color: #6d4b93;
  border: 2px solid #b38acd;
  border-radius: 25px;
  padding: 40px;
  width: 600px;
  text-align: left;
  color: white;
}

.title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 10px;
}

.subtitle {
  font-size: 16px;
  margin-bottom: 30px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-input {
  padding: 12px;
  border: 1px solid white;
  border-radius: 25px;
  background-color: #6d4b93;
  color: white;
}

.form-input::placeholder {
  color: #ddd;
}

.link-forgot {
  display: inline-block;
  margin-top: 10px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #d0b4f1;
  text-decoration: underline;
}

.link-register {
  font-size: 14px;
  color: white;
}

.link-register a {
  font-weight: bold;
  color: white;
  text-decoration: underline;
  cursor: pointer;
}
</style>
