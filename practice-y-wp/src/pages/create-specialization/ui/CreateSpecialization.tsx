import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import styles from "./CreateSpecialization.module.scss";
import {
    useCreateSpecializationMutation,
} from "@/entities/specialization/api/specializationApi";
import {
    validateTitle,
    validateSlug,
    validateDescription,
    validateImageUrl,
} from "@/entities/specialization/lib/validation";

interface FormState {
    title: string;
    slug: string;
    description: string;
    imageSrc: string;
}

function CreateSpecialization() {
    const navigate = useNavigate();
    const [createSpecialization, { isLoading }] =
        useCreateSpecializationMutation();

    const [form, setForm] = useState<FormState>({
        title: "",
        slug: "",
        description: "",
        imageSrc: "",
    });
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
            title: validateTitle(form.title),
            slug: validateSlug(form.slug),
            description: validateDescription(form.description),
            imageSrc: validateImageUrl(form.imageSrc),
        };

        setErrors(newErrors);
        if (Object.values(newErrors).some(Boolean)) return;

        try {
            await createSpecialization({
                title: form.title.trim(),
                slug: form.slug.trim(),
                description: form.description.trim(),
                imageSrc: form.imageSrc.trim() || undefined,
            }).unwrap();
            navigate("..");
        } catch (err) {
            setServerError("Не удалось создать специальность. Попробуйте ещё раз.");
            console.warn("Create specialization failed", err);
        }
    };

    return (
        <div className={styles.page}>
            <Link to=".." className={styles.back}>
                ← Ко всем специальностям
            </Link>

            <h1>Новая специальность</h1>

            <form className={styles.card} onSubmit={handleSubmit} noValidate>
                <label className={styles.field}>
                    <span>Название</span>
                    <input
                        value={form.title}
                        onChange={(e) => setField("title", e.target.value)}
                        placeholder="Например: React"
                    />
                    {errors.title && <span className={styles.error}>{errors.title}</span>}
                </label>

                <label className={styles.field}>
                    <span>Slug</span>
                    <input
                        value={form.slug}
                        onChange={(e) => setField("slug", e.target.value)}
                        placeholder="react"
                    />
                    {errors.slug && <span className={styles.error}>{errors.slug}</span>}
                </label>

                <label className={styles.field}>
                    <span>Описание</span>
                    <textarea
                        value={form.description}
                        onChange={(e) => setField("description", e.target.value)}
                        placeholder="React разработчик"
                        rows={4}
                    />
                    {errors.description && (
                        <span className={styles.error}>{errors.description}</span>
                    )}
                </label>

                <label className={styles.field}>
                    <span>Ссылка на изображение</span>
                    <input
                        value={form.imageSrc}
                        onChange={(e) => setField("imageSrc", e.target.value)}
                        placeholder="image.jpg"
                    />
                    {errors.imageSrc && (
                        <span className={styles.error}>{errors.imageSrc}</span>
                    )}
                </label>

                {serverError && <div className={styles.error}>{serverError}</div>}

                <button type="submit" className={styles.submit} disabled={isLoading}>
                    {isLoading ? "Сохраняем..." : "Создать"}
                </button>
            </form>
        </div>
    );
}

export default CreateSpecialization;
