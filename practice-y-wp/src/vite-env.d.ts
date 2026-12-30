interface ImportMetaEnv {
    readonly VITE_BASE_API_URL: string;
    readonly VITE_QLIST_BASE_API_URL: string;
    readonly VITE_QLIST_API_TOKEN: string;
    readonly MODE: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
