import LoginPage from '../support/pages/LoginPage'

describe('Funcionalidade: Login', () => {
    
    it('Deve realizar login com sucesso', () => {
        // Usando as ações que criamos no Page Object
        LoginPage.acessarSite();
        LoginPage.preencherLogin('standard_user', 'secret_sauce');
        LoginPage.clicarNoBotaoLogin();

        // Validação: Verificamos se chegamos na página de produtos
        cy.get('.title').should('have.text', 'Products');
    });

});

it('Deve realizar login e adicionar um produto ao carrinho', () => {
        LoginPage.acessarSite();
        LoginPage.preencherLogin('standard_user', 'secret_sauce');
        LoginPage.clicarNoBotaoLogin();
        
        // Novo passo:
        LoginPage.adicionarMochilaAoCarrinho();
    });