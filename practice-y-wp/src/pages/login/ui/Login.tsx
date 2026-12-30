import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import type * as React from "react";

import styles from "./Login.module.scss";
import { useLoginMutation } from "@/features/auth/api/authApi";
import {
    validateEmail,
    validatePasswordMin,
} from "@/features/auth/lib/validation";

interface FormState {
    email: string;
    password: string;
}

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const [login, { isLoading }] = useLoginMutation();
    const from = (location.state as { from?: string } | null)?.from ?? "/profile";

    const [form, setForm] = useState<FormState>({ email: "", password: "" });
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [serverError, setServerError] = useState("");

    const setField = <K extends keyof FormState>(key: K, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setServerError("");

        const newErrors: typeof errors = {
            email: validateEmail(form.email),
            password: validatePasswordMin(form.password),
        };

        setErrors(newErrors);
        if (Object.values(newErrors).some(Boolean)) return;

        try {
            const result = await login({
                username: form.email.trim(),
                password: form.password,
            }).unwrap();

            localStorage.setItem("token", result.access_token);
            //navigate("/welcome");
            navigate(from, { replace: true });

        } catch {
            setServerError("Неверный email или пароль");
        }
    };

    return (
        <div className={styles.page}>
            <form className={styles.card} onSubmit={handleSubmit} noValidate>
                <h2>Вход</h2>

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

                {serverError && <div className={styles.error}>{serverError}</div>}

                <button type="submit" className={styles.submit} disabled={isLoading}>
                    {isLoading ? "Входим..." : "Войти"}
                </button>

                <p className={styles.switch}>
                    Нет аккаунта? <Link to="/registration">Зарегистрироваться</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
