import type { ArticleInput } from '../api/client';

const publishButtonName = /publish article/i;

export const editorPage = {
  open(): void {
    cy.findByRole('link', { name: /new article/i }).click();
    cy.location('pathname').should('eq', '/editor');
    this.title().should('be.visible');
  },

  title(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.findByPlaceholderText('Article Title');
  },

  description(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.findByPlaceholderText("What's this article about?");
  },

  body(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.findByPlaceholderText('Write your article (in markdown)');
  },

  publishButton(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.findByRole('button', { name: publishButtonName });
  },

  fill(article: Pick<ArticleInput, 'title' | 'description' | 'body'>): void {
    this.title().type(article.title, { delay: 0 });
    this.description().type(article.description, { delay: 0 });
    this.body().type(article.body, { delay: 0 });
  },

  submit(): void {
    this.publishButton().click();
  },
};
