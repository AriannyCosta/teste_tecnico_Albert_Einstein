import type { Article } from '../../support/api/client';
import { register } from '../../support/api/client';
import { expectArticleContract } from '../../support/assertions/article';
import { trackArticle } from '../../support/cleanup';
import { buildArticle, buildUser } from '../../support/data/factory';
import { stubArticleCreateFailure } from '../../support/network/publish';
import { articlePage } from '../../support/pages/article.page';
import { editorPage } from '../../support/pages/editor.page';
import { feedPage } from '../../support/pages/feed.page';
import { openHomeWithSession } from '../../support/session';

describe('UI — Editor de artigo', () => {
  it('Publicar pela interface o mesmo artigo persistido pela API', () => {
    const user = buildUser();
    const article = buildArticle();

    register(user).then((session) => {
      cy.intercept('POST', /\/api\/articles\/?$/).as('publishArticle');
      openHomeWithSession(session.token);
      cy.findByRole('link', { name: session.username }).should('be.visible');

      editorPage.open();
      editorPage.fill(article);
      editorPage.submit();

      cy.wait('@publishArticle').then((interception) => {
        expect(interception.response?.statusCode).to.eq(201);

        const created = interception.response?.body?.article as Article;
        expectArticleContract(created, {
          title: article.title,
          description: article.description,
          body: article.body,
          username: session.username,
        });
        trackArticle({ slug: created.slug, token: session.token });

        cy.location('pathname').should('eq', `/article/${created.slug}`);
        articlePage.expectContent(created.title, created.body);
        feedPage.openGlobal();
        feedPage.expectArticle(created.title, created.description);
      });
    });
  });

  it('Manter o editor utilizável quando a API responde 500', () => {
    const user = buildUser();
    const article = buildArticle();

    register(user).then((session) => {
      openHomeWithSession(session.token);
      editorPage.open();
      editorPage.fill(article);
      stubArticleCreateFailure();
      editorPage.submit();

      cy.wait('@createArticle').its('response.statusCode').should('eq', 500);
      cy.findByText(/article could not be saved/i).should('be.visible');
      cy.location('pathname').should('eq', '/editor');
      editorPage.title().should('have.value', article.title);
      editorPage.description().should('have.value', article.description);
      editorPage.body().should('have.value', article.body);
      editorPage.publishButton().should('be.enabled');
      cy.findByRole('link', { name: /new article/i }).should('be.visible');
    });
  });
});
