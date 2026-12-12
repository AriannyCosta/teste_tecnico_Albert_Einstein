const JWT_PATTERN = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

export type Credentials = {
  username: string;
  email: string;
  password: string;
};

export type Session = Credentials & {
  token: string;
};

export type ArticleInput = {
  title: string;
  description: string;
  body: string;
  tagList?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  body: string;
  createdAt: string;
  author: {
    username: string;
  };
};

type ErrorBody = {
  message?: string;
  errors?: unknown;
  status?: string;
  article?: unknown;
  user?: { token?: unknown };
};

function apiUrl(): string {
  const url = Cypress.expose('apiUrl');

  if (typeof url !== 'string' || url.length === 0) {
    throw new Error('apiUrl ausente na configuracao publica do Cypress');
  }

  return url;
}

function errorDetail(response: Cypress.Response<unknown>): string {
  const body = response.body as ErrorBody | string | null;

  if (typeof body === 'string') {
    return body.slice(0, 180);
  }

  if (body?.message) {
    return String(body.message);
  }

  if (body?.errors) {
    return JSON.stringify(body.errors).slice(0, 180);
  }

  return `status ${response.status}`;
}

export function expectStatus(response: Cypress.Response<unknown>, expected: number | number[]): void {
  const accepted = Array.isArray(expected) ? expected : [expected];
  expect(response.status, errorDetail(response)).to.be.oneOf(accepted);
}

function request(options: Partial<Cypress.RequestOptions> & Pick<Cypress.RequestOptions, 'method' | 'url'>) {
  return cy.request({
    failOnStatusCode: false,
    log: false,
    ...options,
  });
}

export function assertJwt(token: unknown): asserts token is string {
  expect(token, 'JWT').to.be.a('string').and.match(JWT_PATTERN);
}

function submitRegistration(user: Credentials) {
  return request({
    method: 'POST',
    url: `${apiUrl()}/users`,
    body: { user },
  });
}

export function register(user: Credentials): Cypress.Chainable<Session> {
  return submitRegistration(user).then((response) => {
    expectStatus(response, 201);
    const token = (response.body as { user?: { token?: unknown } }).user?.token;
    assertJwt(token);

    return { ...user, token };
  });
}

export function login(email: string, password: string) {
  return request({
    method: 'POST',
    url: `${apiUrl()}/users/login`,
    body: { user: { email, password } },
  });
}

export function submitArticle(token: string, article: ArticleInput) {
  return request({
    method: 'POST',
    url: `${apiUrl()}/articles`,
    headers: { Authorization: `Token ${token}` },
    body: { article: { tagList: [], ...article } },
  });
}

export function createArticle(token: string, article: ArticleInput): Cypress.Chainable<Article> {
  return submitArticle(token, article).then((response) => {
    expectStatus(response, 201);
    return (response.body as { article: Article }).article;
  });
}

export function createArticleWithoutCredentials(article: ArticleInput) {
  return request({
    method: 'POST',
    url: `${apiUrl()}/articles`,
    body: { article: { tagList: [], ...article } },
  });
}

export function deleteArticle(token: string, slug: string) {
  return request({
    method: 'DELETE',
    url: `${apiUrl()}/articles/${encodeURIComponent(slug)}`,
    headers: { Authorization: `Token ${token}` },
  });
}
