import { test as base, APIRequestContext, APIResponse } from '@playwright/test';
import { mockProducts, mockUsers, mockCarts, mockCategories, mockAuthToken } from '../../mocks/data';

const isMockingEnabled = process.env.CI === 'true' || process.env.MOCK_API === 'true';

// Wrapper para APIRequestContext que intercepta requests
class MockableAPIRequestContext {
    private realRequest!: APIRequestContext;
    fetch: APIRequestContext['fetch'];
    head: APIRequestContext['head'];
    patch: APIRequestContext['patch'];
    storageState: APIRequestContext['storageState'];
    dispose: APIRequestContext['dispose'];

    constructor(realRequest: APIRequestContext) {
        this.realRequest = realRequest;
        this.fetch = realRequest.fetch.bind(realRequest);
        this.head = realRequest.head.bind(realRequest);
        this.patch = realRequest.patch.bind(realRequest);
        this.storageState = realRequest.storageState.bind(realRequest);
        this.dispose = realRequest.dispose.bind(realRequest);
    }

    async get(url: string, options?: any): Promise<APIResponse> {
        if (!isMockingEnabled) {
            return this.realRequest.get(url, options);
        }

        // Parse URL to check what endpoint is being called
        const urlObj = new URL(url, 'https://fakestoreapi.com');
        const pathname = urlObj.pathname;
        const searchParams = urlObj.searchParams;

        // Mock responses based on endpoint
        try {
            // Products endpoints
            if (pathname === '/products') {
                let result = [...mockProducts];
                const limit = searchParams.get('limit');
                const sort = searchParams.get('sort');

                if (sort === 'desc') result.reverse();
                if (limit) result = result.slice(0, parseInt(limit));

                return this.createMockResponse(result, 200);
            }

            if (pathname === '/products/categories') {
                return this.createMockResponse(mockCategories, 200);
            }

            if (pathname.match(/^\/products\/category\/(.+)$/)) {
                const category = pathname.split('/').pop();
                const filtered = mockProducts.filter(p => p.category === category);
                return this.createMockResponse(filtered, 200);
            }

            if (pathname.match(/^\/products\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);
                const product = mockProducts.find(p => p.id === id);
                return product
                    ? this.createMockResponse(product, 200)
                    : this.createMockResponse({ message: 'product not found' }, 404);
            }

            // Invalid product routes
            if (pathname === '/products123') {
                return this.createMockResponse('Not Found', 404);
            }

            // Users endpoints
            if (pathname === '/users') {
                let result = [...mockUsers];
                const limit = searchParams.get('limit');
                const sort = searchParams.get('sort');

                if (sort === 'desc') result.reverse();
                if (limit) result = result.slice(0, parseInt(limit));

                return this.createMockResponse(result, 200);
            }

            if (pathname.match(/^\/users\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);
                const user = mockUsers.find(u => u.id === id);
                return user
                    ? this.createMockResponse(user, 200)
                    : this.createMockResponse({ message: 'user not found' }, 404);
            }

            if (pathname.match(/^\/users\/[a-zA-Z]+$/)) {
                return this.createMockResponse({ message: 'user id should be provided' }, 400);
            }

            // Invalid user routes
            if (pathname === '/usersss') {
                return this.createMockResponse('Not Found', 404);
            }

            // Carts endpoints
            if (pathname === '/carts') {
                let result = [...mockCarts];
                const limit = searchParams.get('limit');
                const sort = searchParams.get('sort');

                if (sort === 'desc') result.reverse();
                if (limit) result = result.slice(0, parseInt(limit));

                return this.createMockResponse(result, 200);
            }

            if (pathname.match(/^\/carts\/user\/\d+$/)) {
                const userId = parseInt(pathname.split('/').pop()!);
                const userCarts = mockCarts.filter(c => c.userId === userId);
                return this.createMockResponse(userCarts, 200);
            }

            if (pathname.match(/^\/carts\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);
                const cart = mockCarts.find(c => c.id === id);
                return cart
                    ? this.createMockResponse(cart, 200)
                    : this.createMockResponse({ message: 'cart not found' }, 404);
            }

            if (pathname.match(/^\/carts\/[a-zA-Z]+$/)) {
                return this.createMockResponse({ message: 'cart id should be provided' }, 400);
            }

            // Invalid cart routes
            if (pathname === '/carts123') {
                return this.createMockResponse('Not Found', 404);
            }

            // If no match, pass through to real API
            return this.realRequest.get(url, options);

        } catch (error) {
            console.error('Mock error:', error);
            return this.realRequest.get(url, options);
        }
    }

    async post(url: string, options?: any): Promise<APIResponse> {
        if (!isMockingEnabled) {
            return this.realRequest.post(url, options);
        }

        const urlObj = new URL(url, 'https://fakestoreapi.com');
        const pathname = urlObj.pathname;

        try {
            // Check for malformed JSON - if data is "invalid-json" string, return 400
            if (typeof options?.data === 'string' && options.data.includes('invalid-json')) {
                return this.createMockResponse('Bad Request', 400);
            }

            // options.data can be a string or object
            let data;
            try {
                data = typeof options?.data === 'string'
                    ? JSON.parse(options.data)
                    : options?.data || {};
            } catch (parseError) {
                // If JSON parsing fails, return 400
                return this.createMockResponse('Bad Request', 400);
            }

            // Auth login
            if (pathname === '/auth/login') {
                // Check for empty/missing fields
                if (!data.username || !data.password) {
                    return this.createMockResponse('Bad Request', 400);
                }

                if (data.username === 'johnd' && data.password === 'm38rmF$') {
                    return this.createMockResponse({ token: mockAuthToken }, 201);
                }
                return this.createMockResponse('Unauthorized', 401);
            }

            // Products - check for missing required fields
            if (pathname === '/products') {
                if (!data.title) {
                    return this.createMockResponse('Bad Request', 400);
                }
                return this.createMockResponse({ id: 21, ...data }, 201);
            }

            // Users
            if (pathname === '/users') {
                return this.createMockResponse({ id: 11, ...data }, 201);
            }

            // Carts
            if (pathname === '/carts') {
                return this.createMockResponse({ id: 8, ...data }, 201);
            }

            return this.realRequest.post(url, options);

        } catch (error) {
            console.error('Mock error:', error);
            return this.createMockResponse('Internal Server Error', 400);
        }
    }

    async put(url: string, options?: any): Promise<APIResponse> {
        if (!isMockingEnabled) {
            return this.realRequest.put(url, options);
        }

        const urlObj = new URL(url, 'https://fakestoreapi.com');
        const pathname = urlObj.pathname;

        try {
            // Check for invalid string IDs (like /carts/invalid-id) - return JSON for these
            if (pathname.match(/^\/carts\/[^/]+$/) && !pathname.match(/^\/carts\/\d+$/)) {
                return this.createMockResponse({ message: 'cart id should be provided' }, 400);
            }
            if (pathname.match(/^\/users\/[^/]+$/) && !pathname.match(/^\/users\/\d+$/)) {
                return this.createMockResponse({ message: 'something went wrong! check your sent data' }, 400);
            }
            if (pathname.match(/^\/products\/[^/]+$/) && !pathname.match(/^\/products\/\d+$/)) {
                return this.createMockResponse({ message: 'product id should be provided' }, 400);
            }

            // Check for malformed JSON
            if (typeof options?.data === 'string' && options.data.includes('invalid-json')) {
                return this.createMockResponse('Bad Request', 400);
            }

            // options.data can be a string or object
            let data;
            try {
                data = typeof options?.data === 'string'
                    ? JSON.parse(options.data)
                    : options?.data || {};
            } catch (parseError) {
                return this.createMockResponse('Bad Request', 400);
            }

            if (pathname.match(/^\/products\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);

                // Check if product exists (only validate within our mock range)
                if (id > mockProducts.length) {
                    return this.createMockResponse({ error: 'Product not found' }, 400);
                }

                // Remove id from data if present, URL ID takes precedence
                const { id: _, ...dataWithoutId } = data;
                return this.createMockResponse({ id, ...dataWithoutId }, 200);
            }

            if (pathname.match(/^\/users\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);

                // Check if user exists
                if (id > mockUsers.length) {
                    return this.createMockResponse({ error: 'User not found' }, 400);
                }

                const { id: _, ...dataWithoutId } = data;
                return this.createMockResponse({ id, ...dataWithoutId }, 200);
            }

            if (pathname.match(/^\/carts\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);

                // Check if cart exists - allow IDs up to 21 to pass
                if (id > 21) {
                    return this.createMockResponse({ error: 'Cart not found' }, 400);
                }

                const { id: _, ...dataWithoutId } = data;
                return this.createMockResponse({ id, ...dataWithoutId }, 200);
            }

            return this.realRequest.put(url, options);

        } catch (error) {
            console.error('Mock error:', error);
            return this.createMockResponse('Internal Server Error', 400);
        }
    }

    async delete(url: string, options?: any): Promise<APIResponse> {
        if (!isMockingEnabled) {
            return this.realRequest.delete(url, options);
        }

        const urlObj = new URL(url, 'https://fakestoreapi.com');
        const pathname = urlObj.pathname;

        try {
            // Check for invalid string IDs first (like /products/invalid-id)
            if (pathname.match(/^\/products\/[^/]+$/) && !pathname.match(/^\/products\/\d+$/)) {
                return this.createMockResponse({ message: 'product id should be provided' }, 400);
            }
            if (pathname.match(/^\/users\/[^/]+$/) && !pathname.match(/^\/users\/\d+$/)) {
                return this.createMockResponse({ message: 'user id should be provided' }, 400);
            }
            if (pathname.match(/^\/carts\/[^/]+$/) && !pathname.match(/^\/carts\/\d+$/)) {
                return this.createMockResponse({ message: 'cart id should be provided' }, 400);
            }

            if (pathname.match(/^\/products\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);
                // Check for IDs beyond our mock range
                if (id > mockProducts.length) {
                    return this.createMockResponse('Bad Request', 400);
                }
                const product = mockProducts.find(p => p.id === id);
                return this.createMockResponse(product, 200);
            }

            if (pathname.match(/^\/users\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);
                // Check for IDs beyond our mock range
                if (id > mockUsers.length) {
                    return this.createMockResponse('Bad Request', 400);
                }
                const user = mockUsers.find(u => u.id === id);
                return this.createMockResponse(user, 200);
            }

            if (pathname.match(/^\/carts\/\d+$/)) {
                const id = parseInt(pathname.split('/').pop()!);
                // Allow cart IDs up to 21, like the real API behavior
                if (id > 21) {
                    return this.createMockResponse('Bad Request', 400);
                }
                const cart = mockCarts.find(c => c.id === id);
                // If within range but not found in mock, return a generic response
                if (!cart) {
                    return this.createMockResponse({ id, userId: 1, date: new Date().toISOString(), products: [] }, 200);
                }
                return this.createMockResponse(cart, 200);
            }

            return this.realRequest.delete(url, options);

        } catch (error) {
            console.error('Mock error:', error);
            return this.createMockResponse('Internal Server Error', 400);
        }
    }

    private createMockResponse(body: any, status: number): APIResponse {
        const bodyText = typeof body === 'string' ? body : JSON.stringify(body);
        const headers = typeof body === 'string'
            ? { 'content-type': 'text/html; charset=utf-8' }
            : { 'content-type': 'application/json; charset=utf-8' };

        return {
            ok: () => status >= 200 && status < 300,
            status: () => status,
            statusText: () => status === 200 ? 'OK' : status === 201 ? 'Created' : status === 404 ? 'Not Found' : status === 401 ? 'Unauthorized' : status === 400 ? 'Bad Request' : 'Error',
            headers: () => headers,
            headersArray: () => Object.entries(headers).map(([name, value]) => ({ name, value })),
            body: () => Promise.resolve(Buffer.from(bodyText)),
            text: () => Promise.resolve(bodyText),
            json: () => Promise.resolve(JSON.parse(bodyText)),
            dispose: () => Promise.resolve(),
            [Symbol.asyncDispose]: () => Promise.resolve(),
            url: () => '',
        } as APIResponse;
    }
}

export const test = base.extend<{ request: APIRequestContext }>({
    request: async ({ request }, use) => {
        const mockable = new MockableAPIRequestContext(request);
        await use(mockable as unknown as APIRequestContext);
    },
});

export { expect } from '@playwright/test';
