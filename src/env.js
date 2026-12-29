import { defineEnvVars } from '@sveltejs/kit/env';

// Private values may be missing: each consumer checks for itself and fails
// with a specific message (supabaseAdmin at import, scraperClient via a 401,
// devLogin only in dev), as they did under $env/dynamic/private.
const optional = (/** @type {string | undefined} */ input) => input;

export const variables = defineEnvVars({
	PUBLIC_SUPABASE_URL: { public: true, static: true },
	PUBLIC_SUPABASE_PUBLISHABLE_KEY: { public: true, static: true },
	SCRAPER_API_KEY: { schema: optional },
	SUPABASE_SERVICE_ROLE_KEY: { schema: optional },
	DEV_LOGIN_EMAIL: { schema: optional },
	DEV_LOGIN_PASSWORD: { schema: optional }
});
