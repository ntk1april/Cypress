describe('Todo List Component', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('starts with an empty todo list', () => {
    cy.get('[data-testid="todo-list"]').children().should('have.length', 0);
  });

  it('adds a new todo', () => {
    cy.get('[data-testid="todo-input"]').type('Buy groceries');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    cy.get('[data-testid="todo-list"]').should('contain', 'Buy groceries');
    cy.get('[data-testid="todo-list"]').children().should('have.length', 1);
  });

  it('adds multiple todos', () => {
    const todos = ['Task 1', 'Task 2', 'Task 3'];
    
    todos.forEach(todo => {
      cy.get('[data-testid="todo-input"]').type(todo);
      cy.get('[data-testid="add-todo-btn"]').click();
    });
    
    todos.forEach(todo => {
      cy.get('[data-testid="todo-list"]').should('contain', todo);
    });
    
    cy.get('[data-testid="todo-list"]').children().should('have.length', 3);
  });

  it('clears input after adding todo', () => {
    cy.get('[data-testid="todo-input"]').type('Test todo');
    cy.get('[data-testid="add-todo-btn"]').click();
    cy.get('[data-testid="todo-input"]').should('have.value', '');
  });

  it('does not add empty todos', () => {
    cy.get('[data-testid="add-todo-btn"]').click();
    cy.get('[data-testid="todo-list"]').children().should('have.length', 0);
    
    cy.get('[data-testid="todo-input"]').type('   ');
    cy.get('[data-testid="add-todo-btn"]').click();
    cy.get('[data-testid="todo-list"]').children().should('have.length', 0);
  });

  it('toggles todo completion', () => {
    cy.get('[data-testid="todo-input"]').type('Test todo');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    // Click on the todo text to toggle
    cy.get('[data-testid="todo-list"]').contains('Test todo').click();
    cy.get('[data-testid="todo-list"]').contains('Test todo')
      .should('have.css', 'text-decoration')
      .and('include', 'line-through');
    
    // Click again to untoggle
    cy.get('[data-testid="todo-list"]').contains('Test todo').click();
    cy.get('[data-testid="todo-list"]').contains('Test todo')
      .should('have.css', 'text-decoration')
      .and('not.include', 'line-through');
  });

  it('deletes a todo', () => {
    cy.get('[data-testid="todo-input"]').type('Todo to delete');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    cy.get('[data-testid="todo-list"]').should('contain', 'Todo to delete');
    cy.get('[data-testid="todo-list"]').children().should('have.length', 1);
    
    cy.contains('Delete').click();
    cy.get('[data-testid="todo-list"]').should('not.contain', 'Todo to delete');
    cy.get('[data-testid="todo-list"]').children().should('have.length', 0);
  });

  it('deletes the correct todo when multiple exist', () => {
    cy.get('[data-testid="todo-input"]').type('Todo 1');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    cy.get('[data-testid="todo-input"]').type('Todo 2');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    cy.get('[data-testid="todo-input"]').type('Todo 3');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    // Delete the second todo
    cy.get('[data-testid="todo-list"]').children().eq(1).contains('Delete').click();
    
    cy.get('[data-testid="todo-list"]').should('contain', 'Todo 1');
    cy.get('[data-testid="todo-list"]').should('not.contain', 'Todo 2');
    cy.get('[data-testid="todo-list"]').should('contain', 'Todo 3');
    cy.get('[data-testid="todo-list"]').children().should('have.length', 2);
  });

  it('adds todo with Enter key', () => {
    cy.get('[data-testid="todo-input"]').type('Quick todo{enter}');
    cy.get('[data-testid="todo-list"]').should('contain', 'Quick todo');
  });

  it('maintains state across multiple operations', () => {
    // Add some todos
    cy.get('[data-testid="todo-input"]').type('Todo 1');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    cy.get('[data-testid="todo-input"]').type('Todo 2');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    cy.get('[data-testid="todo-input"]').type('Todo 3');
    cy.get('[data-testid="add-todo-btn"]').click();
    
    // Complete one
    cy.get('[data-testid="todo-list"]').contains('Todo 2').click();
    
    // Delete one
    cy.get('[data-testid="todo-list"]').children().eq(0).contains('Delete').click();
    
    // Verify state
    cy.get('[data-testid="todo-list"]').should('not.contain', 'Todo 1');
    cy.get('[data-testid="todo-list"]').should('contain', 'Todo 2');
    cy.get('[data-testid="todo-list"]').should('contain', 'Todo 3');
    cy.get('[data-testid="todo-list"]').children().should('have.length', 2);
    
    // Verify completed state persists
    cy.get('[data-testid="todo-list"]').contains('Todo 2')
      .should('have.css', 'text-decoration')
      .and('include', 'line-through');
  });
});