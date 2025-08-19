<template>
  <div class="container">
    <form>
      <h2>Login</h2>
        <label for="email" class="form-label">Digite seus dados de acesso abaixo.</label>
        <input type="text" placeholder="CPF*">
        <input type="text" placeholder="Senha*">
        <a href="#">Esqueceu sua senha? </a>
        <router-link to="Chat">
          <button>LOGIN</button >
        </router-link>
      <span>Novo aqui? <a href="#">Cadastre-se</a></span>
    </form>
  </div>
</template>

<script>
export default {
  name: 'Login'
}
</script>

<style>
* {
  text-align: left;
  color: white;
}
body {  
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-image: url('@/assets/TelaLogin.png');
}
.container{
  background-color: #896fb1 !important ;
  margin-left: 205% !important;
  height: 62vb;
  max-width: none !important;
}

input{
  background-color: #896fb1 !important ;
  font-style: italic;

}
a{
  color: white;
  font-style: italic; 
}
span{
  font-style: italic;
}
button {
  display: flex;
  align-items: center;   
  border: none;
  border-radius: 50px;     
  width: 110px;                
  height: 40px;               
  background: #2f1f4a;
  margin: 15px;
  font-size: 16px;              
  font-weight: bold;            
  font-family: Arial, Helvetica, sans-serif;
  padding-left: 25px;          
  color: white;    
}

</style>