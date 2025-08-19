<template>
  <div class="chat-app d-flex flex-column vh-100">
    <header class="d-flex justify-content-between align-items-center px-4 py-3 bg-purple">
      <div class="d-flex align-items-center gap-2">
        <h3 class="m-0">Thémis.AI</h3>
      </div>
      <div class="dots">
        <router-link to="/config" class="text-decoration-none fs-3">&bull;&bull;&bull;</router-link>
      </div>
    </header>

    <div class="chat flex-grow-1 overflow-auto">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message mb-3 p-3 rounded-4 text-white"
        :class="msg.from === 'user' ? 'bg-primary align-self-end' : 'bg-secondary'"
      >
        {{ msg.text }}
      </div>
    </div>

    <footer class="bg-dark-purple p-3 d-flex align-items-center gap-2">
      <input
        v-model="inputText"
        @keypress.enter="sendMessage"
        type="text"
        class="form-control rounded-pill px-4 py-2 text-white bg-primary border-0"
        placeholder="Do que você precisa hoje?"
      />
      <button class="btn btn-primary rounded-pill px-4" @click="sendMessage">Enviar</button>
      <button class="btn btn-light rounded-pill px-4" @click="clearChat">Limpar</button>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'Chat',
  data() {
    return {
      inputText: '',
      messages: [
        {
          text:
            'Você está passando por alguma dificuldade? Posso te ajudar a encontrar apoio perto de você.',
          from: 'bot',
        },
      ],
    };
  },
  methods: {
    sendMessage() {
      const text = this.inputText.trim();
      if (text !== '') {
        this.messages.push({ text, from: 'user' });
        this.inputText = '';

        setTimeout(() => {
          this.messages.push({
            text: 'Irei buscar ajuda de imediato.',
            from: 'bot',
          });
        }, 500);
      }
    },
    clearChat() {
      this.messages = [];
    },
  },
};
</script>

<style scoped>
.bg-purple {
  background-color: #b49bd2;
}

.bg-primary {
  background-color: #6d4a8f !important;
}

.bg-secondary {
  background-color: #463376 !important;
}

.bg-dark-purple {
  background-color: #30264a !important;
}

.chat {
  display: flex;
  flex-direction: column;
  padding: 40px;
  background-color: white;
}

.message {
  max-width: 500px;
  font-size: 1.2rem;
}

input::placeholder {
  color: #d1c3e2;
}
</style>
