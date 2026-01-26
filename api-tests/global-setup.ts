import { FullConfig } from '@playwright/test';

export default async function globalSetup(config: FullConfig) {
    const useMocking = process.env.CI === 'true' || process.env.MOCK_API === 'true';

    if (useMocking) {
        console.log('🎭 API Mocking ENABLED - Using mock responses');
    } else {
        console.log('🌐 API Mocking DISABLED - Using real API');
    }
}
