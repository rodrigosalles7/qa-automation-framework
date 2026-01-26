import { APIResponse, expect } from '@playwright/test';

export class APIHelpers {
    /**
     * Valida status code da resposta
     */
    static async validateStatusCode(response: APIResponse, expectedStatus: number) {
        expect(response.status()).toBe(expectedStatus);
    }

    /**
     * Valida headers da resposta
     */
    static async validateHeaders(response: APIResponse, expectedHeaders: Record<string, string>) {
        const headers = response.headers();

        for (const [key, value] of Object.entries(expectedHeaders)) {
            expect(headers[key.toLowerCase()]).toContain(value);
        }
    }

    /**
     * Valida estrutura do corpo da resposta
     */
    static async validateResponseBody(response: APIResponse, schema: any) {
        const body = await response.json();

        for (const [key, expectedValue] of Object.entries(schema)) {
            expect(body).toHaveProperty(key);

            // Se um valor é fornecido no schema, valida se o valor contém a string esperada
            if (expectedValue) {
                expect(String(body[key])).toContain(String(expectedValue));
            }
        }

        return body;
    }

    /**
     * Valida que a resposta contém os campos esperados
     */
    static validateFields(body: any, expectedFields: string[]) {
        expectedFields.forEach(field => {
            expect(body).toHaveProperty(field);
        });
    }

    /**
     * Valida que um array não está vazio
     */
    static validateNonEmptyArray(data: any[]) {
        expect(Array.isArray(data)).toBeTruthy();
        expect(data.length).toBeGreaterThan(0);
    }

    /**
     * Valida que um array está vazio
     */
    static validateEmptyArray(data: any[]) {
        expect(Array.isArray(data)).toBeTruthy();
        expect(data.length).toBe(0);
    }

    /**
     * Gera dados aleatórios para testes
     */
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