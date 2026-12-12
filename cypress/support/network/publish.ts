export function stubArticleCreateFailure(): void {
  cy.intercept('POST', /\/api\/articles\/?$/, (request) => {
    request.reply({
      statusCode: 500,
      body: {
        errors: {
          article: ['could not be saved'],
        },
      },
    });
  }).as('createArticle');
}
