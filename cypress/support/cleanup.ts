import { deleteArticle } from './api/client';

type TrackedArticle = {
  slug: string;
  token: string;
};

const QUEUE = '__pendingArticles';

function queue(): TrackedArticle[] {
  const shared = Cypress as typeof Cypress & { [QUEUE]?: TrackedArticle[] };

  if (!shared[QUEUE]) {
    shared[QUEUE] = [];
  }

  return shared[QUEUE];
}

export function trackArticle(article: TrackedArticle): void {
  queue().push(article);
}

export function drainArticles(): void {
  const batch = queue().splice(0, queue().length);

  for (const article of batch) {
    deleteArticle(article.token, article.slug).then((response) => {
      expect(response.status, `teardown ${article.slug}`).to.be.oneOf([200, 204, 404]);
    });
  }
}
