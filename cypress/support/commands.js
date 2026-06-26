// ***********************************************
// Custom Cypress Commands
// ***********************************************

// Add a todo item
Cypress.Commands.add('addTodo', (todoText) => {
  cy.get('[data-testid="todo-input"]').type(todoText);
  cy.get('[data-testid="add-todo-btn"]').click();
});

// Increment counter multiple times
Cypress.Commands.add('incrementCounter', (times = 1) => {
  for (let i = 0; i < times; i++) {
    cy.get('[data-testid="increment-btn"]').click();
  }
});

// Decrement counter multiple times
Cypress.Commands.add('decrementCounter', (times = 1) => {
  for (let i = 0; i < times; i++) {
    cy.get('[data-testid="decrement-btn"]').click();
  }
});

// Reset counter
Cypress.Commands.add('resetCounter', () => {
  cy.get('[data-testid="reset-btn"]').click();
});

// Get counter value
Cypress.Commands.add('getCounterValue', () => {
  return cy.get('[data-testid="count-display"]').invoke('text').then((text) => {
    return parseInt(text.replace('Count: ', ''));
  });
});

// Add multiple todos
Cypress.Commands.add('addMultipleTodos', (todos) => {
  todos.forEach(todo => {
    cy.addTodo(todo);
  });
});

// Delete todo by text
Cypress.Commands.add('deleteTodoByText', (todoText) => {
  cy.get('[data-testid="todo-list"]')
    .contains(todoText)
    .parent()
    .contains('Delete')
    .click();
});

// Toggle todo by text
Cypress.Commands.add('toggleTodoByText', (todoText) => {
  cy.get('[data-testid="todo-list"]').contains(todoText).click();
});

// Check if todo is completed
Cypress.Commands.add('isTodoCompleted', (todoText) => {
  return cy.get('[data-testid="todo-list"]')
    .contains(todoText)
    .should('have.css', 'text-decoration')
    .then((textDecoration) => {
      return textDecoration.includes('line-through');
    });
});