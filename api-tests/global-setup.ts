import { test as base } from '@playwright/test';

// Adiciona delay entre testes no CI para evitar rate limiting
export const test = base.extend({
    page: async ({ page }, use) => {
        await use(page);

        // Delay de 100ms entre testes quando rodando no CI
        if (process.env.CI) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    },
});

export { expect } from '@playwright/test';
