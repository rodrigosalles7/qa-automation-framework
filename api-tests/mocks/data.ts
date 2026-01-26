// Mock data for API responses

export const mockProducts = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: `Product ${i + 1}`,
    price: Math.random() * 100 + 10,
    description: `Description for product ${i + 1}`,
    category: ['electronics', 'jewelery', "men's clothing", "women's clothing"][i % 4],
    image: `https://fakestoreapi.com/img/product${i + 1}.jpg`,
    rating: { rate: Math.random() * 5, count: Math.floor(Math.random() * 500) }
}));

export const mockUsers = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    email: `user${i + 1}@example.com`,
    username: `user${i + 1}`,
    password: `password${i + 1}`,
    name: { firstname: `First${i + 1}`, lastname: `Last${i + 1}` },
    address: {
        city: 'city',
        street: 'street',
        number: i + 1,
        zipcode: '12345',
        geolocation: { lat: '0', long: '0' }
    },
    phone: '1-234-567-8901'
}));

export const mockCarts = Array.from({ length: 7 }, (_, i) => ({
    id: i + 1,
    userId: (i % 3) + 1,
    date: new Date().toISOString(),
    products: [{ productId: 1, quantity: 2 }]
}));

export const mockCategories = ['electronics', 'jewelery', "men's clothing", "women's clothing"];

export const mockAuthToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
