export function validateName(value: string): string | undefined {
    if (!value.trim()) return "Обязательное поле";
    if (value.trim().length < 2) return "Минимум 2 символа";
}

export function validateEmail(value: string): string | undefined {
    if (!value.trim()) return "Обязательное поле";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "Введите корректный email";
    }
}
