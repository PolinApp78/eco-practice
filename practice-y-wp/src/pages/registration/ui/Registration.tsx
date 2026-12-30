import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";

import styles from "./Registration.module.scss";
import {
    useSignUpMutation,
} from "@/features/auth/api/authApi";
import {
    validateUsername,
    validateEmail,
    validatePassword,
    CONSENT_ERROR,
    CONFIRM_ERROR,
} from "@/features/auth/lib/validation";

interface FormState {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    dataConsent: boolean;
    newsletter: boolean;
}

const initialForm: FormState = {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    dataConsent: false,
    newsletter: false,
};

function Registration() {
    const navigate = useNavigate();
    const [signUp, { isLoading }] = useSignUpMutation();

    const [form, setForm] = useState<FormState>(initialForm);
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [serverError, setServerError] = useState("");

    const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setServerError("");

        const newErrors: typeof errors = {
            username: validateUsername(form.username),
            email: validateEmail(form.email),
            password: validatePassword(form.password),
            confirmPassword:
                form.confirmPassword === form.password ? "" : CONFIRM_ERROR,
            dataConsent: form.dataConsent ? "" : CONSENT_ERROR,
        };

        const hasErrors = Object.values(newErrors).some(Boolean);
        setErrors(newErrors);
        if (hasErrors) return;

        try {
            await signUp({
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
            }).unwrap();
            navigate("/login");
        } catch (err) {
            const message =
                "data" in (err as { data?: unknown }) &&
                typeof (err as { data?: { message?: string } }).data?.message === "string"
                    ? (err as { data: { message: string } }).data.message
                    : "Не удалось зарегистрироваться. Возможно, email уже занят — попробуйте другой.";

            setServerError(message);
        }
    };

    return (
        <div className={styles.page}>
            <form className={styles.card} onSubmit={handleSubmit} noValidate>
                <h2>Регистрация</h2>

                <label className={styles.field}>
                    <span>Имя пользователя</span>
                    <input
                        type="text"
                        value={form.username}
                        onChange={(e) => setField("username", e.target.value)}
                        placeholder="Введите имя"
                    />
                    {errors.username && <span className={styles.error}>{errors.username}</span>}
                </label>

                <label className={styles.field}>
                    <span>Электронная почта</span>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setField("email", e.target.value)}
                        placeholder="Введите email"
                    />
                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                </label>

                <label className={styles.field}>
                    <span>Пароль</span>
                    <input
                        type="password"
                        value={form.password}
                        onChange={(e) => setField("password", e.target.value)}
                        placeholder="Введите пароль"
                    />
                    {errors.password && <span className={styles.error}>{errors.password}</span>}
                </label>

                <label className={styles.field}>
                    <span>Подтверждение пароля</span>
                    <input
                        type="password"
                        value={form.confirmPassword}
                        onChange={(e) => setField("confirmPassword", e.target.value)}
                        placeholder="Повторите пароль"
                    />
                    {errors.confirmPassword && (
                        <span className={styles.error}>{errors.confirmPassword}</span>
                    )}
                </label>

                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        checked={form.dataConsent}
                        onChange={(e) => setField("dataConsent", e.target.checked)}
                    />
                    <span>Согласен на обработку персональных данных</span>
                </label>
                {errors.dataConsent && <span className={styles.error}>{errors.dataConsent}</span>}

                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        checked={form.newsletter}
                        onChange={(e) => setField("newsletter", e.target.checked)}
                    />
                    <span>Хочу получать рекламную рассылку</span>
                </label>

                {serverError && <div className={styles.error}>{serverError}</div>}

                <button type="submit" className={styles.submit} disabled={isLoading}>
                    {isLoading ? "Отправляем..." : "Зарегистрироваться"}
                </button>

                <p className={styles.switch}>
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </form>
        </div>
    );
}

export default Registration;
