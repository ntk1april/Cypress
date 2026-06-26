describe('Counter Component', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('starts at zero', () => {
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 0');
  });

  it('increments the counter', () => {
    cy.get('[data-testid="increment-btn"]').click();
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 1');
    
    cy.get('[data-testid="increment-btn"]').click();
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 2');
  });

  it('decrements the counter', () => {
    cy.get('[data-testid="decrement-btn"]').click();
    cy.get('[data-testid="count-display"]').should('contain', 'Count: -1');
  });

  it('resets the counter', () => {
    cy.get('[data-testid="increment-btn"]').click();
    cy.get('[data-testid="increment-btn"]').click();
    cy.get('[data-testid="increment-btn"]').click();
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 3');
    
    cy.get('[data-testid="reset-btn"]').click();
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 0');
  });

  it('can increment and decrement multiple times', () => {
    // Increment 5 times
    for (let i = 0; i < 5; i++) {
      cy.get('[data-testid="increment-btn"]').click();
    }
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 5');
    
    // Decrement 3 times
    for (let i = 0; i < 3; i++) {
      cy.get('[data-testid="decrement-btn"]').click();
    }
    cy.get('[data-testid="count-display"]').should('contain', 'Count: 2');
  });
});