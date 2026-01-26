import { test as base } from '@playwright/test';

// Adiciona delay entre testes no CI para evitar rate limiting
export const test = base.extend({
    page: async ({ page }, use) => {
        await use(page);

        // Delay de 2 segundos entre testes quando rodando no CI
        if (process.env.CI) {
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    },

    request: async ({ request }, use) => {
        // Adiciona delay antes de cada teste com request
        if (process.env.CI) {
            await new Promise(resolve => setTimeout(resolve, 1500));
        }

        await use(request);

        // Delay após cada teste
        if (process.env.CI) {
            await new Promise(resolve => setTimeout(resolve, 1500));
        }
    },
});

export { expect } from '@playwright/test';
