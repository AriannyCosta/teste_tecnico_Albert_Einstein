export const feedPage = {
  openGlobal(): void {
    cy.findByRole('link', { name: /^home$/i }).click();
    cy.findByText(/global feed/i).click();
  },

  expectArticle(title: string, description: string): void {
    cy.findByRole('heading', { level: 1, name: title }).should('be.visible');
    cy.findByText(description).should('be.visible');
  },
};
