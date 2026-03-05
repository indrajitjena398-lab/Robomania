/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_RECAPTCHA_SITE_KEY?: string;
	readonly VITE_RECAPTCHA_ALLOWED_DOMAINS?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
