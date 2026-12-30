export const USERNAME_ERROR = "Минимум 3 символа, только буквы и цифры";
export const EMAIL_ERROR = "Введите корректный email";
export const PASSWORD_ERROR =
    "Минимум 8 символов, хотя бы 1 заглавная буква, 1 цифра и 1 спецсимвол";
export const CONFIRM_ERROR = "Пароли не совпадают";
export const PASSWORD_MIN_ERROR = "Пароль минимум 8 символов";
export const CONSENT_ERROR = "Необходимо согласие на обработку персональных данных";

export const validateUsername = (value: string) =>
    /^[A-Za-zА-Яа-яЁё0-9]{3,}$/.test(value.trim()) ? "" : USERNAME_ERROR;

export const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : EMAIL_ERROR;

export const validatePassword = (value: string) =>
    /^(?=.*[A-ZА-ЯЁ])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(value) ? "" : PASSWORD_ERROR;

export const validatePasswordMin = (value: string) =>
    value.length >= 8 ? "" : PASSWORD_MIN_ERROR;
