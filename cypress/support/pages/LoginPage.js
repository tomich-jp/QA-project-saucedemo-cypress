class LoginPage {
    // Ações que fazemos na página de Login
    acessarSite() {
        cy.visit('/');
    }

    preencherLogin(usuario, senha) {
        cy.get('[data-test="username"]').type(usuario);
        cy.get('[data-test="password"]').type(senha);
    }

    clicarNoBotaoLogin() {
        cy.get('[data-test="login-button"]').click();
    }

    adicionarMochilaAoCarrinho() {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        // Validamos se o ícone do carrinho agora mostra "1"
        cy.get('.shopping_cart_badge').should('have.text', '1');
    }

}

// Exportamos para que o teste consiga usar
export default new LoginPage();

