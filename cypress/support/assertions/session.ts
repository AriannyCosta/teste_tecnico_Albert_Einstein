import { assertJwt, expectStatus } from '../api/client';

type AuthBody = {
  user?: { token?: unknown };
  errors?: unknown;
};

export function expectAuthenticatedLogin(response: Cypress.Response<unknown>): string {
  expectStatus(response, [200, 201]);
  const token = (response.body as AuthBody).user?.token;
  assertJwt(token);
  return token;
}

export function expectRejectedLogin(response: Cypress.Response<unknown>): void {
  expectStatus(response, [401, 403]);
  const body = response.body as AuthBody;
  expect(body.user?.token, 'token em login rejeitado').to.eq(undefined);
  expect(body.errors, 'payload de erro').to.be.an('object');
}
