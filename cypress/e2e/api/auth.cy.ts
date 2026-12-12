import { login, register } from '../../support/api/client';
import { expectAuthenticatedLogin, expectRejectedLogin } from '../../support/assertions/session';
import { buildUser } from '../../support/data/factory';

describe('API — Cadastro e autenticação', () => {
  it('Registrar um usuário dinâmico e autenticar com JWT', () => {
    const user = buildUser();

    register(user).then((session) => {
      login(session.email, session.password).then((response) => {
        expectAuthenticatedLogin(response);
      });
    });
  });

  it('Rejeitar login com senha inválida', () => {
    const user = buildUser();

    register(user).then((session) => {
      login(session.email, 'senha-incorreta').then((response) => {
        expectRejectedLogin(response);
      });
    });
  });
});
