import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import styles from "./EditSpecialization.module.scss";
import {
    useGetSpecializationQuery,
    useUpdateSpecializationMutation,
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

function EditSpecialization() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const idNum = Number(id);
    const isIdValid = id !== undefined && Number.isInteger(idNum) && idNum > 0;

    const { data, isLoading, isError } = useGetSpecializationQuery(idNum, {
        skip: !isIdValid,
    });
    const [updateSpecialization, { isLoading: isSaving }] =
        useUpdateSpecializationMutation();

    const [form, setForm] = useState<FormState>({
        title: "",
        slug: "",
        description: "",
        imageSrc: "",
    });
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
    const [serverError, setServerError] = useState("");


    useEffect(() => {
        if (data) {
            setForm({
                title: data.title,
                slug: data.slug,
                description: data.description,
                imageSrc: data.imageSrc ?? "",
            });
        }
    }, [data]);

    if (!isIdValid) return <div className={styles.page}>Некорректный идентификатор</div>;
    if (isLoading) return <div className={styles.page}>Загружаем...</div>;
    if (isError || !data) {
        return <div className={styles.page}>Специальность не найдена</div>;
    }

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
            await updateSpecialization({
                id: idNum,
                body: {
                    title: form.title.trim(),
                    slug: form.slug.trim(),
                    description: form.description.trim(),
                    imageSrc: form.imageSrc.trim() || undefined,
                },
            }).unwrap();
            navigate(`../${idNum}`);
        } catch (err) {
            setServerError("Не удалось сохранить изменения. Попробуйте ещё раз.");
            console.warn("Update specialization failed", err);
        }
    };

    return (
        <div className={styles.page}>
            <Link to={`../${idNum}`} className={styles.back}>
                ← Назад к специальности
            </Link>

            <h1>Редактирование: {data.title}</h1>

            <form className={styles.card} onSubmit={handleSubmit} noValidate>
                <label className={styles.field}>
                    <span>Название</span>
                    <input
                        value={form.title}
                        onChange={(e) => setField("title", e.target.value)}
                    />
                    {errors.title && <span className={styles.error}>{errors.title}</span>}
                </label>

                <label className={styles.field}>
                    <span>Slug</span>
                    <input
                        value={form.slug}
                        onChange={(e) => setField("slug", e.target.value)}
                    />
                    {errors.slug && <span className={styles.error}>{errors.slug}</span>}
                </label>

                <label className={styles.field}>
                    <span>Описание</span>
                    <textarea
                        value={form.description}
                        onChange={(e) => setField("description", e.target.value)}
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

                <button type="submit" className={styles.submit} disabled={isSaving}>
                    {isSaving ? "Сохраняем..." : "Сохранить"}
                </button>
            </form>
        </div>
    );
}

export default EditSpecialization;
