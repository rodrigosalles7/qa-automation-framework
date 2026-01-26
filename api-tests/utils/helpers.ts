import { APIResponse, expect, APIRequestContext } from '@playwright/test';

export class APIHelpers {

    /**
     * Adiciona um delay entre requisições para evitar rate limiting
     */
    static async waitBetweenRequests(ms: number = 1000) {
        await new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Faz uma requisição com retry e backoff exponencial
     */
    static async requestWithRetry(
        request: APIRequestContext,
        method: 'get' | 'post' | 'put' | 'delete' | 'patch',
        url: string,
        options?: any,
        maxRetries: number = 3
    ): Promise<APIResponse> {
        let lastError: Error | null = null;

        for (let attempt = 0; attempt <= maxRetries; attempt++) {
            try {
                // Adiciona delay progressivo entre tentativas
                if (attempt > 0) {
                    const backoffTime = Math.min(1000 * Math.pow(2, attempt), 10000);
                    console.log(`Tentativa ${attempt + 1}/${maxRetries + 1} após ${backoffTime}ms`);
                    await this.waitBetweenRequests(backoffTime);
                }

                const response = await request[method](url, options);

                // Se receber 403, espera mais tempo antes de retornar
                if (response.status() === 403 && attempt < maxRetries) {
                    console.log(`Recebido 403, aguardando antes de retry...`);
                    continue;
                }

                return response;
            } catch (error) {
                lastError = error as Error;
                if (attempt === maxRetries) {
                    throw error;
                }
            }
        }

        throw lastError;
    }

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

            // Se um valor é fornecido no schema, valida se o valor contém a string esperada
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