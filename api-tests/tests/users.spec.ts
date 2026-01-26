import { test, expect } from './fixtures/mockable-request.fixture';
import { API_CONFIG, TEST_DATA } from '../config/api.config';
import { APIHelpers } from '../utils/helpers';

test.describe('Users API Tests', () => {

    test.describe('GET /users - Testes Positivos', () => {

        test('Deve retornar lista de todos os usuários', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const users = await response.json();
            APIHelpers.validateNonEmptyArray(users);

            APIHelpers.validateFields(users[0], ['id', 'email', 'username', 'name', 'address', 'phone']);
        });

        test('Deve retornar um usuário específico por ID', async ({ request }) => {
            const userId = 1;

            const response = await request.get(`${API_CONFIG.endpoints.users}/${userId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const user = await response.json();
            expect(user.id).toBe(userId);
            APIHelpers.validateFields(user, ['id', 'email', 'username', 'password', 'name']);
        });

        test('Deve retornar usuários com limite especificado', async ({ request }) => {
            const limit = 5;

            const response = await request.get(`${API_CONFIG.endpoints.users}?limit=${limit}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const users = await response.json();
            APIHelpers.validateNonEmptyArray(users);
            APIHelpers.validateFields(users[0], ['id', 'email', 'username', 'name', 'address', 'phone']);
            expect(users.length).toBe(limit);
        });

        test('Deve retornar usuários ordenados', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}?sort=desc`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const users = await response.json();
            APIHelpers.validateNonEmptyArray(users);
            APIHelpers.validateFields(users[0], ['id', 'email', 'username', 'name', 'address', 'phone']);
            expect(users[0].id).toBeGreaterThan(users[users.length - 1].id);
        });
    });

    test.describe('GET /users - Testes Negativos', () => {

        test('Deve retornar 404 para rota inexistente', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}ss`);

            await APIHelpers.validateStatusCode(response, 404);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html' });
        });

        test('Deve retornar 400 para ID inválido', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}/abc`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            await APIHelpers.validateResponseBody(response, { message: 'user id should be provided' });

        });
    });

    test.describe('POST /users - Testes Positivos', () => {

        test('Deve criar um novo usuário com dados válidos', async ({ request }) => {
            const newUser = {
                ...TEST_DATA.validUser,
                id: APIHelpers.generateRandomData().id,
                username: APIHelpers.generateRandomData().username,
                email: APIHelpers.generateRandomData().email,
                password: APIHelpers.generateRandomData().password
            };

            const response = await request.post(`${API_CONFIG.endpoints.users}`, {
                data: newUser
            });

            await APIHelpers.validateStatusCode(response, 201);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const user = await response.json();
            expect(user).toHaveProperty('id');
        });
    });

    test.describe('POST /users - Testes Negativos', () => {

        test('Deve falhar ao enviar payload malformado', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.users}`, {
                data: 'invalid-json'
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, {
                'content-type': 'text/html; charset=utf-8'
            });
        })

    });

    test.describe('PUT /users - Testes Positivos', () => {

        test('Deve atualizar um usuário existente', async ({ request }) => {
            const userId = 1;
            const updatedUser = {
                ...TEST_DATA.validUser,
                id: userId,
                username: 'updateduser'
            };

            const response = await request.put(`${API_CONFIG.endpoints.users}/${userId}`, {
                data: updatedUser
            });

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const user = await response.json();
            expect(user.id).toBe(userId);
        });
    });

    test.describe('PUT /users - Testes Negativos', () => {

        test('Deve falhar ao atualizar usuário inexistente', async ({ request }) => {
            const invalidId = 'abc';

            const response = await request.put(`${API_CONFIG.endpoints.users}/${invalidId}`, {
                data: TEST_DATA.validUser
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            await APIHelpers.validateResponseBody(response, { message: 'something went wrong! check your sent data' });

        });

        test('Deve falhar ao enviar payload malformado', async ({ request }) => {
            const response = await request.put(`${API_CONFIG.endpoints.users}/1`, {
                data: 'invalid-json'
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });
    });

    test.describe('DELETE /users - Testes Positivos', () => {

        test('Deve deletar um usuário existente', async ({ request }) => {
            const userId = 1;

            const response = await request.delete(`${API_CONFIG.endpoints.users}/${userId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const user = await response.json();
            expect(user.id).toBe(userId);
        });
    });

    test.describe('DELETE /users - Testes Negativos', () => {

        test('Deve falhar ao deletar com ID inválido', async ({ request }) => {
            const response = await request.delete(`${API_CONFIG.endpoints.users}/abc`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            await APIHelpers.validateResponseBody(response, { message: 'user id should be provided' });
        });
    });

    test.describe('POST /auth/login - Testes de Autenticação', () => {

        test('Deve fazer login com credenciais válidas', async ({ request }) => {
            const credentials = {
                username: 'johnd',
                password: 'm38rmF$'
            };

            const response = await request.post(`${API_CONFIG.endpoints.auth}`, {
                data: credentials
            });

            await APIHelpers.validateStatusCode(response, 201);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const authResponse = await response.json();
            expect(authResponse).toHaveProperty('token');
        });

        test('Deve falhar com senha incorreta - erro 401', async ({ request }) => {
            const credentials = {
                username: 'johnd',
                password: 'wrongpassword'
            };

            const response = await request.post(`${API_CONFIG.endpoints.auth}`, {
                data: credentials
            });

            await APIHelpers.validateStatusCode(response, 401);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });

        test('Deve falhar com usuário inexistente - erro 401', async ({ request }) => {
            const credentials = {
                username: 'nonexistentuser',
                password: 'm38rmF'
            };

            const response = await request.post(`${API_CONFIG.endpoints.auth}`, {
                data: credentials
            });

            await APIHelpers.validateStatusCode(response, 401);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });

        test('Deve falhar com campos obrigatórios em branco - erro 400', async ({ request }) => {
            const credentials = {
                username: '',
                password: ''
            };

            const response = await request.post(`${API_CONFIG.endpoints.auth}`, {
                data: credentials
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });

        test('Deve falhar com payload inválido - erro 400', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.auth}`, {
                data: 'invalid-json'
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });
    });
});