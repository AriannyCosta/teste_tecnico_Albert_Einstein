const TOKEN_KEY = 'jwtToken';

export function openHomeWithSession(token: string): void {
  cy.visit('/', {
    onBeforeLoad(win) {
      win.localStorage.setItem(TOKEN_KEY, token);
    },
  });

  cy.findByRole('link', { name: /new article/i }).should('be.visible');
}
