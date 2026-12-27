describe('Newsletter signup', () => {
  const interactive = Cypress.config('isInteractive');

  function fillField(selector: string, value: string) {
    cy.get(selector).type(value, { delay: interactive ? 100 : 10 });

    if (interactive) {
      cy.wait(500);
    }
  }

  it('confirms a subscription after the API accepts the form', () => {
    cy.intercept('POST', '/api/signup', {
      statusCode: 200,
      delay: interactive ? 1500 : 0,
      body: {
        message: 'Thank you for subscribing.',
      },
    }).as('signup');
    cy.visit('/');

    fillField('#firstName', 'Juliano');
    fillField('#lastName', 'Vargas');
    fillField('#email', 'juliano@example.com');
    cy.get('#subscribe-btn').click();

    cy.wait('@signup').its('request.body').should('deep.equal', {
      firstName: 'Juliano',
      lastName: 'Vargas',
      email: 'juliano@example.com',
    });
    cy.contains('[role="status"]', 'Thank you for subscribing.').should('be.visible');
  });
});
