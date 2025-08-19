import { createRouter, createWebHistory } from 'vue-router';
import Login from '@/components/Login.vue';
import Cadastro from '../components/Cadastro.vue';
import cadastrocon from '../components/cadastrocon.vue';
import Chat from '../components/Chat.vue';
import config from '../components/config.vue';
// import inicio from '../components/inicio.vue';


const routes = [
    {path: '/', name: 'Login-tela', component: Login},
    // {path: '/inicio', name:'inicial-tela', component: inicio},
    {path: '/Cadastro', name: 'cadastro-tela', component: Cadastro},
    {path: '/cadastrocon', name: 'cadastroConcluido-tela', component: cadastrocon},
    {path: '/Chat', name: 'chat-tela', component: Chat},
    {path: '/config', name: 'config-tela', component: config}  
];


export const router = createRouter({
    history: createWebHistory(),
    routes
});