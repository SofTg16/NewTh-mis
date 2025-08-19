const { mount } = require('@vue/test-utils')
const Login = require('@/components/Login.vue');


describe('Login.vue', () => {
  beforeEach(() => {
    // Limpa mocks antes de cada teste
    jest.clearAllMocks()
    window.localStorage.clear()
  })

  it('exibe alerta se CPF ou senha estiverem vazios', async () => {
    const wrapper = mount(Login)

    // Mock do alert
    window.alert = jest.fn()

    // Deixa os campos vazios
    await wrapper.setData({ cpf: '', senha: '' })

    // Executa o método de login
    await wrapper.vm.dados()

    expect(window.alert).toHaveBeenCalledWith('Por favor, preencha o CPF e a Senha.')
  })

  it('chama o método de login ao enviar o formulário', async () => {
    const wrapper = mount(Login)

    // Preenche campos
    await wrapper.setData({ cpf: '12345678900', senha: 'senha123' })

    // Espiona o método
    const dadosMock = jest.spyOn(wrapper.vm, 'dados')

    // Envia o formulário
    await wrapper.find('form').trigger('submit.prevent')

    expect(dadosMock).toHaveBeenCalled()
  })

  it('salva o CPF no localStorage se confirmado', async () => {
    const wrapper = mount(Login)

    // Preenche os campos
    await wrapper.setData({ cpf: '12345678900', senha: 'senha123' })

    // Mock do confirm
    window.confirm = jest.fn(() => true)

    // Espionar o localStorage
    const setItemSpy = jest.spyOn(window.localStorage.__proto__, 'setItem')

    // Chama o método
    await wrapper.vm.dados()

    expect(setItemSpy).toHaveBeenCalledWith('cpf', '12345678900')
  })
})
