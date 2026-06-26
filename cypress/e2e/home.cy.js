describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('displays the home page correctly', () => {
    cy.contains('Next.js + Cypress Testing').should('be.visible');
    cy.contains('Welcome to the Cypress testing demo').should('be.visible');
  });

  it('navigates to about page', () => {
    cy.contains('About Page').click();
    cy.url().should('include', '/about');
    cy.contains('This is a demo application').should('be.visible');
  });

  it('navigates back to home from about page', () => {
    cy.contains('About Page').click();
    cy.contains('Back to Home').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });
});