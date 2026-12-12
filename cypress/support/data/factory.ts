import type { ArticleInput, Credentials } from '../api/client';

function uniqueId(): string {
  const time = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 6);
  return `${time}${random}`.slice(-12);
}

export function buildUser(): Credentials {
  const id = uniqueId();

  return {
    username: `qa${id}`,
    email: `qa.${id}@example.test`,
    password: `Pw${id}`,
  };
}

export function buildArticle(): ArticleInput {
  const id = uniqueId();

  return {
    title: `Artigo ${id}`,
    description: `Descrição ${id}`,
    body: `Corpo do artigo ${id} para validar a publicação.`,
    tagList: [],
  };
}
