import { test, expect } from './fixtures/mockable-request.fixture';
import { API_CONFIG, TEST_DATA } from '../config/api.config';
import { APIHelpers } from '../utils/helpers';

test.describe('Users API Tests', () => {

    test.describe('GET /users - Positive Tests', () => {

        test('Should return list of all users', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const users = await response.json();
            APIHelpers.validateNonEmptyArray(users);

            APIHelpers.validateFields(users[0], ['id', 'email', 'username', 'name', 'address', 'phone']);
        });

        test('Should return a specific user by ID', async ({ request }) => {
            const userId = 1;

            const response = await request.get(`${API_CONFIG.endpoints.users}/${userId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const user = await response.json();
            expect(user.id).toBe(userId);
            APIHelpers.validateFields(user, ['id', 'email', 'username', 'password', 'name']);
        });

        test('Should return users with specified limit', async ({ request }) => {
            const limit = 5;

            const response = await request.get(`${API_CONFIG.endpoints.users}?limit=${limit}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const users = await response.json();
            APIHelpers.validateNonEmptyArray(users);
            APIHelpers.validateFields(users[0], ['id', 'email', 'username', 'name', 'address', 'phone']);
            expect(users.length).toBe(limit);
        });

        test('Should return sorted users', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}?sort=desc`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const users = await response.json();
            APIHelpers.validateNonEmptyArray(users);
            APIHelpers.validateFields(users[0], ['id', 'email', 'username', 'name', 'address', 'phone']);
            expect(users[0].id).toBeGreaterThan(users[users.length - 1].id);
        });
    });

    test.describe('GET /users - Negative Tests', () => {

        test('Should return 404 for non-existent route', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}ss`);

            await APIHelpers.validateStatusCode(response, 404);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html' });
        });

        test('Should return 400 for invalid ID', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.users}/abc`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            await APIHelpers.validateResponseBody(response, { message: 'user id should be provided' });

        });
    });

    test.describe('POST /users - Positive Tests', () => {

        test('Should create a new user with valid data', async ({ request }) => {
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

    test.describe('POST /users - Negative Tests', () => {

        test('Should fail when sending malformed payload', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.users}`, {
                data: 'invalid-json'
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, {
                'content-type': 'text/html; charset=utf-8'
            });
        })

    });

    test.describe('PUT /users - Positive Tests', () => {

        test('Should update an existing user', async ({ request }) => {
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

    test.describe('PUT /users - Negative Tests', () => {

        test('Should fail when updating non-existent user', async ({ request }) => {
            const invalidId = 'abc';

            const response = await request.put(`${API_CONFIG.endpoints.users}/${invalidId}`, {
                data: TEST_DATA.validUser
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            await APIHelpers.validateResponseBody(response, { message: 'something went wrong! check your sent data' });

        });

        test('Should fail when sending malformed payload', async ({ request }) => {
            const response = await request.put(`${API_CONFIG.endpoints.users}/1`, {
                data: 'invalid-json'
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });
    });

    test.describe('DELETE /users - Positive Tests', () => {

        test('Should delete an existing user', async ({ request }) => {
            const userId = 1;

            const response = await request.delete(`${API_CONFIG.endpoints.users}/${userId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const user = await response.json();
            expect(user.id).toBe(userId);
        });
    });

    test.describe('DELETE /users - Negative Tests', () => {

        test('Should fail when deleting with invalid ID', async ({ request }) => {
            const response = await request.delete(`${API_CONFIG.endpoints.users}/abc`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            await APIHelpers.validateResponseBody(response, { message: 'user id should be provided' });
        });
    });

    test.describe('POST /auth/login - Authentication Tests', () => {

        test('Should login with valid credentials', async ({ request }) => {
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

        test('Should fail with incorrect password - error 401', async ({ request }) => {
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

        test('Should fail with non-existent user - error 401', async ({ request }) => {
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

        test('Should fail with blank required fields - error 400', async ({ request }) => {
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

        test('Should fail with invalid payload - 400 error', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.auth}`, {
                data: 'invalid-json'
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });
    });
});