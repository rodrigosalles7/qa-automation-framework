import { test, expect } from './fixtures/mockable-request.fixture';
import { API_CONFIG, TEST_DATA } from '../config/api.config';
import { APIHelpers } from '../utils/helpers';

test.describe('Carts API Tests', () => {

    test.describe('GET /carts - Positive Tests', () => {

        test('Should return list of all carts', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.carts}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const carts = await response.json();
            APIHelpers.validateNonEmptyArray(carts);
            APIHelpers.validateFields(carts[0], ['id', 'userId', 'date', 'products']);
        });

        test('Should return a specific cart by ID', async ({ request }) => {
            const cartId = 1;

            const response = await request.get(`${API_CONFIG.endpoints.carts}/${cartId}`);
            const cart = await response.json();

            expect(cart.id).toBe(cartId);
            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            APIHelpers.validateFields(cart, ['id', 'userId', 'date', 'products']);
        });

        test('Should return carts with specified limit', async ({ request }) => {
            const limit = 5;

            const response = await request.get(`${API_CONFIG.endpoints.carts}?limit=${limit}`);
            const carts = await response.json();

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            APIHelpers.validateFields(carts[0], ['id', 'userId', 'date', 'products']);
            expect(carts.length).toBe(limit);
        });

        test('Should return sorted carts', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.carts}?sort=desc`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const carts = await response.json();
            expect(carts[0].id).toBeGreaterThan(carts[carts.length - 1].id);
            APIHelpers.validateNonEmptyArray(carts);
            APIHelpers.validateFields(carts[0], ['id', 'userId', 'date', 'products']);
        });

        test('Should return carts from a specific user', async ({ request }) => {
            const userId = 1;

            const response = await request.get(`${API_CONFIG.endpoints.carts}/user/${userId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const carts = await response.json();
            APIHelpers.validateNonEmptyArray(carts);
            APIHelpers.validateFields(carts[0], ['id', 'userId', 'date', 'products']);
            carts.forEach((cart: any) => {
                expect(cart.userId).toBe(userId);
            });
        });

        test('Should return carts within a date range', async ({ request }) => {
            const startDate = '2019-12-10';
            const endDate = '2020-10-10';

            const response = await request.get(
                `${API_CONFIG.endpoints.carts}?startdate=${startDate}&enddate=${endDate}`
            );

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const carts = await response.json();
            APIHelpers.validateNonEmptyArray(carts);
            expect(Array.isArray(carts)).toBeTruthy();
            APIHelpers.validateFields(carts[0], ['id', 'userId', 'date', 'products']);
        });
    });

    test.describe('GET /carts - Negative Tests', () => {

        test('Should return 404 for non-existent route /carts123', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.carts}123`);

            await APIHelpers.validateStatusCode(response, 404);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html' });
        });

        test('Should return 400 for invalid ID', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.carts}/abc`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            await APIHelpers.validateResponseBody(response, { message: 'cart id should be provided' });

        });

        test('Should return empty array for user without carts', async ({ request }) => {
            const userId = 99999;

            const response = await request.get(`${API_CONFIG.endpoints.carts}/user/${userId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
            const carts = await response.json();

            APIHelpers.validateEmptyArray(carts);
            expect(Array.isArray(carts)).toBeTruthy();
        });
    });

    test.describe('POST /carts - Positive Tests', () => {

        test('Should create cart with a single product', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.carts}`, {
                data: TEST_DATA.validCart
            });

            await APIHelpers.validateStatusCode(response, 201);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const cart = await response.json();
            APIHelpers.validateNonEmptyArray(cart.products);
            APIHelpers.validateFields(cart, ['id', 'userId', 'products']);
            expect(cart.products).toEqual(TEST_DATA.validCart.products);
        });

        test('Should create cart with multiple products', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.carts}`, {
                data: TEST_DATA.validCartMultipleProducts
            });

            await APIHelpers.validateStatusCode(response, 201);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const cart = await response.json();
            APIHelpers.validateNonEmptyArray(cart.products);
            APIHelpers.validateFields(cart, ['id', 'userId', 'products']);
            expect(cart.products).toEqual(TEST_DATA.validCartMultipleProducts.products);
        });
    });

    test.describe('POST /carts - Negative Tests', () => {

        test('Should fail when sending malformed payload', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.carts}`, {
                data: TEST_DATA.nonFormattedCart
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });
    });

    test.describe('PUT /carts - Positive Tests', () => {

        test('Should update an existing cart', async ({ request }) => {
            const cartId = 21;
            TEST_DATA.updateValidCart.id = cartId;

            const response = await request.put(`${API_CONFIG.endpoints.carts}/${cartId}`, {
                data: TEST_DATA.updateValidCart
            });

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const cart = await response.json();
            expect(cart.id).toBe(cartId);
        });
    });

    test.describe('PUT /carts - Negative Tests', () => {

        test('Should fail when updating non-existent cart', async ({ request }) => {
            const invalidId = "invalid-id";
            TEST_DATA.invalidCartId.id = invalidId;

            const response = await request.put(`${API_CONFIG.endpoints.carts}/${invalidId}`, {
                data: TEST_DATA.invalidCartId
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

        });
    });

    test.describe('DELETE /carts - Positive Tests', () => {

        test('Should delete an existing cart', async ({ request }) => {
            const cartId = 1;

            const response = await request.delete(`${API_CONFIG.endpoints.carts}/${cartId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const cart = await response.json();
            expect(cart.id).toBe(cartId);
        });
    });

    test.describe('DELETE /carts - Negative Tests', () => {

        test('Should fail when deleting with invalid ID', async ({ request }) => {
            const cartId = "invalid-id";

            const response = await request.delete(`${API_CONFIG.endpoints.carts}/${cartId}`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
        });
    });
});