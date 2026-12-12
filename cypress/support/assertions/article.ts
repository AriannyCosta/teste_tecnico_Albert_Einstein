import type { Article } from '../api/client';

export function expectArticleContract(article: Article, expected: { title: string; description: string; body: string; username: string }): void {
  expect(article.slug, 'slug').to.be.a('string').and.not.be.empty;
  expect(article.title, 'title').to.equal(expected.title);
  expect(article.description, 'description').to.equal(expected.description);
  expect(article.body, 'body').to.equal(expected.body);
  expect(article.author, 'author').to.be.an('object');
  expect(article.author.username, 'author.username').to.equal(expected.username);
  expect(article.createdAt, 'createdAt').to.be.a('string');
  expect(Number.isNaN(Date.parse(article.createdAt)), 'createdAt ISO').to.eq(false);
}
