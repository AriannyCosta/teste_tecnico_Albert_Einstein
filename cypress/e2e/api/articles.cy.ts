import { createArticle, createArticleWithoutCredentials, expectStatus, register, submitArticle } from '../../support/api/client';
import { expectArticleContract } from '../../support/assertions/article';
import { trackArticle } from '../../support/cleanup';
import { buildArticle, buildUser } from '../../support/data/factory';

describe('API — Artigos', () => {
  it('Criar um artigo com a estrutura esperada e autenticado ', () => {
    const user = buildUser();
    const article = buildArticle();

    register(user).then((session) => {
      createArticle(session.token, article).then((created) => {
        trackArticle({ slug: created.slug, token: session.token });
        expectArticleContract(created, {
          title: article.title,
          description: article.description,
          body: article.body,
          username: session.username,
        });
      });
    });
  });

  it('Rejeitar título formado apenas por espaços', () => {
    const user = buildUser();
    const article = { ...buildArticle(), title: '   ' };

    register(user).then((session) => {
      submitArticle(session.token, article).then((response) => {
        const slug = (response.body as { article?: { slug?: string } }).article?.slug;

        if (slug) {
          trackArticle({ slug, token: session.token });
        }

        expect(response.status, slug ?? 'titulo em branco').to.eq(422);
      });
    });
  });

  it('Bloquear a criação de artigo sem token', () => {
    createArticleWithoutCredentials(buildArticle()).then((response) => {
      expectStatus(response, 401);

      const body = response.body as { article?: { slug?: string } };
      expect(body.article, 'artigo criado sem credencial').to.eq(undefined);
    });
  });
});
