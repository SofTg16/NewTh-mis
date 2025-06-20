describe('Tela de Login', () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173")
  })

  it('deve exibir erro se os campos estiverem vazios', () => {
    cy.get('button[type="submit"]').click()
    cy.on('window:alert', (msg) => {
      expect(msg).to.equal('Por favor, preencha o CPF e a Senha.')
    })
  })

  it('deve logar corretamente e redirecionar para /cadastrocon', () => {
    // Preenche os campos
    cy.get('input[placeholder="CPF*"]').type('12345678900')
    cy.get('input[placeholder="Senha*"]').type('senha123')

    // Intercepta o confirm antes de clicar
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(true)
    })

    // Clica no botão de login
    cy.get('button[type="submit"]').click()

    // Verifica se foi redirecionado para a rota correta
    cy.url().should('include', '/cadastrocon')
  })

  it('deve permitir navegação para a tela de cadastro', () => {
    cy.contains('Cadastre-se').click()
    cy.url().should('include', '/Cadastro')
  })
})
