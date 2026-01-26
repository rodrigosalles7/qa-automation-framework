export const API_CONFIG = {
    baseURL: 'https://fakestoreapi.com',
    endpoints: {
        products: '/products',
        users: '/users',
        carts: '/carts',
        auth: '/auth/login'
    },
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

export const TEST_DATA = {
    validProduct: {
        id: 21,
        title: 'Test Product',
        price: 13.5,
        description: 'Test description',
        category: 'electronic',
        image: 'https://i.pravatar.cc'
    },
    invalidProduct: {
        title: '',
        price: -10,
        description: '',
        category: ''
    },
    validUser: {
        id: 999,
        username: 'johnd',
        email: 'john@gmail.com',
        password: 'm38rmF$'
    },
    updateValidCart: {
        id: 999,
        userId: 999,
        products: [
            {
                id: 999,
                title: "test product999",
                price: 0.1,
                description: "test description999",
                category: "test category999",
                image: "http://example.com999"
            }
        ]
    },
    validCart: {
        id: 21,
        userId: 1,
        products: [
            {
                id: 12,
                title: "test product",
                price: 0.1,
                description: "test description",
                category: "test category",
                image: "http://example.com"
            }
        ]
    },
    validCartMultipleProducts: {
        id: 22,
        userId: 1,
        products: [
            {
                id: 12,
                title: "test product",
                price: 0.1,
                description: "test description",
                category: "test category",
                image: "http://example.com"
            },
            {
                id: 18,
                title: "test product",
                price: 0.1,
                description: "test description",
                category: "test category",
                image: "http://example.com"
            }
        ]
    },
    invalidCartId: {
        id: "abc",
        userId: 1,
        products: [
            {
                id: 12,
                title: "test product",
                price: 0.1,
                description: "test description",
                category: "test category",
                image: "http://example.com"
            }
        ]
    },
    nonFormattedCart: 'invalid-json',
    allProductCategories: ['jewelery', 'electronics', "men\'s clothing", "women\'s clothing"],
    nonFormattedProduct: 'invalid-json',
};