// describe('My First Test', () => {
//   it('Visits the initial project page', () => {
//     cy.visit('/')
//     cy.contains('Breithorn, Pennine Alps')
   
//   })
// })
describe('Dashboard Page', () => {
  beforeEach(() => {
    cy.intercept('GET', '/api/dashboard', {
      fixture: 'example.json'
    });
  });

  it('should display dashboard data', () => {
    cy.visit('/dashboard');
    cy.get('[data-cy=dashboard-title]').should('contain', 'User Dashboard');
    cy.get('[data-cy=user-stats]').should('exist');
  });
});