export function validateTitle(value: string): string | undefined {
    if (!value.trim()) return "Название обязательно";
    if (value.trim().length < 2) return "Минимум 2 символа";
    if (value.trim().length > 100) return "Максимум 100 символов";
}

export function validateSlug(value: string): string | undefined {
    if (!value.trim()) return "Slug обязателен";
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.trim())) {
        return "Только латиница, цифры и дефисы (react-js-dev)";
    }
}

export function validateDescription(value: string): string | undefined {
    if (!value.trim()) return "Описание обязательно";
    if (value.trim().length > 500) return "Максимум 500 символов";
}

export function validateImageUrl(value: string): string | undefined {
    if (!value.trim()) return;
    try {
        new URL(value);
    } catch {
        return "Введите корректный URL";
    }
}
