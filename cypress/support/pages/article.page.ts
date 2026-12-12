export const articlePage = {
  expectContent(title: string, body: string): void {
    cy.location('pathname').should('match', /\/article\/[^/]+$/);
    cy.findByRole('heading', { level: 1, name: title }).should('be.visible');
    cy.findByText(body).should('be.visible');
  },

};
