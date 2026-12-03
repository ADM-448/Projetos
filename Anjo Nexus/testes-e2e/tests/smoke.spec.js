const { test, expect } = require('@playwright/test');

test('API local e tela de login carregam corretamente', async ({ page, request }) => {
  const resPlanos = await request.get('http://127.0.0.1:8000/api/planos');
  expect(resPlanos.status()).toBe(200);

  const loginRes = await request.post('http://127.0.0.1:8000/api/auth/login', {
    data: {
      email: process.env.EMAIL || 'teste-carga@anjonexus.com.br',
      password: process.env.SENHA || 'TesteCarga@2026',
    },
    headers: { Accept: 'application/json' },
  });
  expect(loginRes.status()).toBe(200);
});
