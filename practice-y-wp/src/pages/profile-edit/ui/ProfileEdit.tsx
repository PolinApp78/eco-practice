import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import styles from "./ProfileEdit.module.scss";
import { useAppDispatch } from "@/shared/lib/redux/hooks";
import { authApi } from "@/features/auth/api/authApi";
import { useAuthUser } from "@/features/auth/lib/useAuthUser";
import { useGetSpecializationsQuery } from "@/entities/specialization/api/specializationApi";
import { useGetSkillsQuery } from "@/entities/skill/api/skillsApi";
import {
    useUpdateUserMutation,
    useUpdateProfileMutation,
} from "@/entities/user/api/userApi";
import { validateName, validateEmail } from "@/features/profile/lib/validation";

interface FormErrors {
    username?: string;
    email?: string;
    specialization?: string;
    skills?: string;
}

function ProfileEdit() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user } = useAuthUser();

    const activeProfile =
        user?.profiles?.find((p) => p.isActive) ?? user?.profiles?.[0];

    const { data: specializationsData } = useGetSpecializationsQuery({
        page: 1,
        limit: 100,
    });
    const { data: skillsData } = useGetSkillsQuery();
    const skills = skillsData?.data ?? [];

    const [updateUser, { isLoading: isSavingUser }] = useUpdateUserMutation();
    const [updateProfile, { isLoading: isSavingProfile }] =
        useUpdateProfileMutation();

    const [form, setForm] = useState({ username: "", email: "", description: "" });
    const [specializationId, setSpecializationId] = useState<number | null>(null);
    const [selectedSkillIds, setSelectedSkillIds] = useState<Set<number>>(new Set());
    const [errors, setErrors] = useState<FormErrors>({});
    const [serverError, setServerError] = useState("");

    const hydratedKeyRef = useRef<string | null>(null);

    useEffect(() => {
        if (!user) return;

        const key = `${user.id}:${activeProfile?.id ?? "none"}`;
        if (hydratedKeyRef.current === key) return;
        hydratedKeyRef.current = key;

        setForm({
            username: user.username,
            email: user.email,
            description: activeProfile?.description ?? "",
        });
        if (activeProfile) {
            setSpecializationId(activeProfile.specializationId || null);
            setSelectedSkillIds(
                new Set(activeProfile.profileSkills?.map((s) => s.id) ?? []),
            );
        }
    }, [user, activeProfile]);

    const setField = <K extends keyof typeof form>(key: K, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const toggleSkill = (id: number, checked: boolean) => {
        setSelectedSkillIds((prev) => {
            const next = new Set(prev);
            if (checked) next.add(id);
            else next.delete(id);
            return next;
        });
        setErrors((prev) => ({ ...prev, skills: undefined }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setServerError("");

        const newErrors: FormErrors = {
            username: validateName(form.username),
            email: validateEmail(form.email),
            specialization:
                specializationId === null ? "Выберите специализацию" : undefined,
            skills:
                selectedSkillIds.size === 0
                    ? "Выберите хотя бы один навык"
                    : undefined,
        };
        setErrors(newErrors);
        if (Object.values(newErrors).some(Boolean)) return;

        try {
            if (!user || !activeProfile) return;

            // PATCH /users/{id}
            await updateUser({
                id: user.id,
                body: {
                    username: form.username.trim(),
                    email: form.email.trim(),
                },
            }).unwrap();

            if (!user || !activeProfile || specializationId === null) return;

            await updateProfile({
                id: activeProfile.id,
                body: {
                    userId: user.id,
                    markingWeight: activeProfile.markingWeight,
                    description: form.description.trim() || null,
                    image_src: activeProfile.image_src,
                    specializationId, // здесь уже number
                    profileSkills: [...selectedSkillIds].map(String),
                },
            }).unwrap();

            dispatch(
                authApi.endpoints.profile.initiate(undefined, {
                    forceRefetch: true,
                }),
            );
            navigate("/profile");
        } catch (err) {
            setServerError("Не удалось сохранить изменения. Попробуйте ещё раз.");
            console.warn("Profile update failed", err);
        }
    };

    const isSaving = isSavingUser || isSavingProfile;

    return (
        <div className={styles.page}>
            <Link to="/profile" className={styles.back}>← Назад к профилю</Link>

            <h1>Редактирование профиля</h1>

            <form className={styles.card} onSubmit={handleSubmit} noValidate>
                <label className={styles.field}>
                    <span>Имя пользователя</span>
                    <input
                        value={form.username}
                        onChange={(e) => setField("username", e.target.value)}
                    />
                    {errors.username && (
                        <span className={styles.error}>{errors.username}</span>
                    )}
                </label>

                <label className={styles.field}>
                    <span>Email</span>
                    <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setField("email", e.target.value)}
                    />
                    {errors.email && (
                        <span className={styles.error}>{errors.email}</span>
                    )}
                </label>

                <label className={styles.field}>
                    <span>Специализация</span>
                    <select
                        value={specializationId ?? ""}
                        onChange={(e) => {
                            setSpecializationId(Number(e.target.value));
                            setErrors((prev) => ({ ...prev, specialization: undefined }));
                        }}
                    >
                        <option value="" disabled>Выберите специализацию</option>
                        {specializationsData?.data?.map((spec) => (
                            <option key={spec.id} value={spec.id}>
                                {spec.title}
                            </option>
                        ))}
                    </select>
                    {errors.specialization && (
                        <span className={styles.error}>{errors.specialization}</span>
                    )}
                </label>

                <div className={styles.field}>
                    <span>Навыки</span>
                    <div className={styles.skills}>
                        {skills.map((skill) => (
                            <label key={skill.id} className={styles.skillItem}>
                                <input
                                    type="checkbox"
                                    checked={selectedSkillIds.has(skill.id)}
                                    onChange={(e) => toggleSkill(skill.id, e.target.checked)}
                                />
                                {skill.title}
                            </label>
                        ))}
                        {skills.length === 0 && <span>Список навыков пуст</span>}
                    </div>
                    {errors.skills && (
                        <span className={styles.error}>{errors.skills}</span>
                    )}
                </div>

                <label className={styles.field}>
                    <span>Обо мне</span>
                    <textarea
                        value={form.description}
                        onChange={(e) => setField("description", e.target.value)}
                        rows={5}
                        placeholder="Расскажите о себе, опыте и том, чем хотите заниматься"
                    />
                </label>

                {serverError && <div className={styles.error}>{serverError}</div>}

                <button type="submit" className={styles.submit} disabled={isSaving}>
                    {isSaving ? "Сохраняем..." : "Обновить"}
                </button>
            </form>
        </div>
    );
}

export default ProfileEdit;
