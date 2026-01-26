import { test, expect } from './fixtures/mockable-request.fixture';
import { API_CONFIG, TEST_DATA } from '../config/api.config';
import { APIHelpers } from '../utils/helpers';

test.describe('Products API Tests', () => {

    test.describe('GET /products - Testes Positivos', () => {

        test('Deve retornar lista de todos os produtos', async ({ request }) => {
            const startTime = Date.now();

            const response = await request.get(`${API_CONFIG.endpoints.products}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const products = await response.json();
            APIHelpers.validateNonEmptyArray(products);

            APIHelpers.validateFields(products[0], ['id', 'title', 'price', 'description', 'category', 'image', 'rating']);
        });

        test('Deve retornar um produto específico por ID', async ({ request }) => {
            const productId = 1;

            const response = await request.get(`${API_CONFIG.endpoints.products}/${productId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const product = await response.json();
            expect(product.id).toBe(productId);
            APIHelpers.validateFields(product, ['id', 'title', 'price', 'description', 'category', 'image', 'rating']);
        });

        test('Deve retornar produtos com limite especificado', async ({ request }) => {
            const limit = 5;

            const response = await request.get(`${API_CONFIG.endpoints.products}?limit=${limit}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const products = await response.json();
            APIHelpers.validateNonEmptyArray(products);
            APIHelpers.validateFields(products[0], ['id', 'title', 'price', 'description', 'category', 'image', 'rating']);
            expect(products.length).toBe(limit);
        });

        test('Deve retornar produtos ordenados (sort=desc)', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.products}?sort=desc`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const products = await response.json();
            APIHelpers.validateNonEmptyArray(products);
            APIHelpers.validateFields(products[0], ['id', 'title', 'price', 'description', 'category', 'image', 'rating']);
            expect(products[0].id).toBeGreaterThan(products[products.length - 1].id);
        });

        test('Deve retornar todas as categorias', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.products}/categories`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const categories = await response.json();
            categories.sort();
            TEST_DATA.allProductCategories.sort();
            APIHelpers.validateNonEmptyArray(categories);
            expect(categories).toEqual(TEST_DATA.allProductCategories);
        });

        test('Deve retornar produtos de uma categoria específica', async ({ request }) => {
            const category = 'electronics';

            const response = await request.get(`${API_CONFIG.endpoints.products}/category/${category}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const products = await response.json();
            APIHelpers.validateNonEmptyArray(products);
            products.forEach((product: any) => {
                expect(product.category).toBe(category);
            });
        });
    });

    test.describe('GET /products - Testes Negativos', () => {

        test('Deve retornar 404 para rota inexistente /products123', async ({ request }) => {
            const response = await request.get(`${API_CONFIG.endpoints.products}123`);

            await APIHelpers.validateStatusCode(response, 404);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html' });
        });

    });

    test.describe('POST /products - Testes Positivos', () => {

        test('Deve criar um novo produto com dados válidos', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.products}`, {
                data: TEST_DATA.validProduct
            });

            await APIHelpers.validateStatusCode(response, 201);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const product = await response.json();
            APIHelpers.validateFields(product, ['id', 'title', 'price', 'description', 'category', 'image']);
            expect(product.title).toEqual(TEST_DATA.validProduct.title);
            expect(product.price).toEqual(TEST_DATA.validProduct.price);
            expect(product.category).toEqual(TEST_DATA.validProduct.category);
        });
    });

    test.describe('POST /products - Testes Negativos', () => {

        test('Deve falhar ao criar produto sem título', async ({ request }) => {
            const response = await request.post(`${API_CONFIG.endpoints.products}`, {
                data: TEST_DATA.nonFormattedProduct
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'text/html; charset=utf-8' });
        });
    });

    test.describe('PUT /products - Testes Positivos', () => {

        test('Deve atualizar um produto existente', async ({ request }) => {
            const productId = 1;
            const updatedData = {
                ...TEST_DATA.validProduct,
                title: 'Updated Product Title',
                category: 'Updated Category',
                price: TEST_DATA.validProduct.price + 10
            };

            const response = await request.put(`${API_CONFIG.endpoints.products}/${productId}`, {
                data: updatedData
            });

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const product = await response.json();
            expect(product.id).toBe(productId);
            expect(product.title).toBe(updatedData.title);
            expect(product.category).toBe(updatedData.category);
            expect(product.price).toBe(updatedData.price);
        });
    });

    test.describe('PUT /products - Testes Negativos', () => {

        test('Deve falhar ao atualizar produto inexistente', async ({ request }) => {
            const invalidId = "invalid-id";

            const response = await request.put(`${API_CONFIG.endpoints.products}/${invalidId}`, {
                data: TEST_DATA.invalidProduct
            });

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
        });
    });

    test.describe('DELETE /products - Testes Positivos', () => {

        test('Deve deletar um produto existente', async ({ request }) => {
            const productId = 1;

            const response = await request.delete(`${API_CONFIG.endpoints.products}/${productId}`);

            await APIHelpers.validateStatusCode(response, 200);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });

            const product = await response.json();
            expect(product.id).toBe(productId);
        });
    });

    test.describe('DELETE /products - Testes Negativos', () => {

        test('Deve falhar ao deletar produto inexistente', async ({ request }) => {
            const invalidId = "invalid-id";

            const response = await request.delete(`${API_CONFIG.endpoints.products}/${invalidId}`);

            await APIHelpers.validateStatusCode(response, 400);
            await APIHelpers.validateHeaders(response, { 'content-type': 'application/json' });
        });
    });
});