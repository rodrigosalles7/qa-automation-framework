import { APIResponse, expect } from '@playwright/test';

export class APIHelpers {

    static async validateStatusCode(response: APIResponse, expectedStatus: number) {
        expect(response.status()).toBe(expectedStatus);
    }

    static async validateHeaders(response: APIResponse, expectedHeaders: Record<string, string>) {
        const headers = response.headers();

        for (const [key, value] of Object.entries(expectedHeaders)) {
            expect(headers[key.toLowerCase()]).toContain(value);
        }
    }

    static async validateResponseBody(response: APIResponse, schema: any) {
        const body = await response.json();

        for (const [key, expectedValue] of Object.entries(schema)) {
            expect(body).toHaveProperty(key);

            // If a value is provided in the schema, validates if the value contains the expected string
            if (expectedValue) {
                expect(String(body[key])).toContain(String(expectedValue));
            }
        }

        return body;
    }

    static validateFields(body: any, expectedFields: string[]) {
        expectedFields.forEach(field => {
            expect(body).toHaveProperty(field);
        });
    }

    static validateNonEmptyArray(data: any[]) {
        expect(Array.isArray(data)).toBeTruthy();
        expect(data.length).toBeGreaterThan(0);
    }

    static validateEmptyArray(data: any[]) {
        expect(Array.isArray(data)).toBeTruthy();
        expect(data.length).toBe(0);
    }

    static generateRandomData() {
        return {
            id: Date.now(),
            email: `test${Date.now()}@example.com`,
            username: `user${Date.now()}`,
            password: `Pass${Date.now()}!`,
            title: `Product ${Date.now()}`,
        };
    }
}