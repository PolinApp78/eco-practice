import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";

import styles from "./Specializations.module.scss";
import { useDebounce } from "@/shared/lib/hooks/useDebounce";
import {
    useGetSpecializationsQuery,
    useDeleteSpecializationMutation,
} from "@/entities/specialization/api/specializationApi";
import { Pagination } from "@/shared/ui/pagination/Pagination";
import { ConfirmModal } from "@/shared/ui/confirm-modal/ConfirmModal";
import { useAuthUser } from "@/features/auth/lib/useAuthUser";

const LIMIT = 10;

function Specializations() {
    const navigate = useNavigate();
    const { isAdmin } = useAuthUser();

    const [searchParams, setSearchParams] = useSearchParams();

    const [searchInput, setSearchInput] = useState(
        searchParams.get("title") ?? "",
    );
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const debouncedSearch = useDebounce(searchInput, 400);

    const page = Number(searchParams.get("page") ?? 1);

    const { data, isLoading, isError } = useGetSpecializationsQuery({
        page,
        limit: LIMIT,
        title: debouncedSearch || undefined,
    });

    const [deleteSpecialization] = useDeleteSpecializationMutation();

    const updateParams = (updates: Record<string, string | number>) => {
        const next = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, value]) => {
            if (value === "" || value === 0) next.delete(key);
            else next.set(key, String(value));
        });
        setSearchParams(next);
    };

    const handleSearchChange = (value: string) => {
        setSearchInput(value);
        updateParams({ title: value, page: 1 });
    };

    const handleResetFilters = () => {
        setSearchInput("");
        setSelectedIds(new Set());
        setSearchParams(new URLSearchParams());
    };

    const toggleSelect = (id: number, checked: boolean) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            if (checked) next.add(id);
            else next.delete(id);
            return next;
        });
    };

    const handleConfirmDelete = async () => {
        setIsDeleting(true);
        setDeleteError("");

        const failedIds: number[] = [];

        try {
            await Promise.all(
                [...selectedIds].map(async (id) => {
                    try {
                        await deleteSpecialization(id).unwrap();
                    } catch {
                        failedIds.push(id);
                    }
                }),
            );
        } finally {
            setIsDeleting(false);
        }

        if (failedIds.length > 0) {
            setDeleteError(
                `Не удалось удалить ${failedIds.length} из ${selectedIds.size}. Обновите страницу и попробуйте снова.`,
            );
        }

        setSelectedIds(new Set());
        setIsConfirmOpen(false);
    };

    if (isLoading) return <div className={styles.page}>Загружаем...</div>;
    if (isError || !data) {
        return <div className={styles.page}>Не удалось загрузить специальности</div>;
    }

    const totalPages = Math.max(1, Math.ceil(data.total / LIMIT));

    return (
        <div className={styles.page}>
            <div className={styles.controls}>
                <input
                    type="search"
                    className={styles.search}
                    placeholder="Поиск по названию..."
                    value={searchInput}
                    onChange={(e) => handleSearchChange(e.target.value)}
                />

                <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={handleResetFilters}
                >
                    Сбросить фильтр
                </button>

                {isAdmin && (
                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.deleteBtn}
                            onClick={() => setIsConfirmOpen(true)}
                            disabled={selectedIds.size === 0 || isDeleting}
                        >
                            Удалить выбранное{selectedIds.size > 0 ? ` (${selectedIds.size})` : ""}
                        </button>

                        <button
                            type="button"
                            className={styles.addBtn}
                            onClick={() => navigate("create")}
                        >
                            Добавить
                        </button>
                    </div>
                )}
            </div>

            {deleteError && <div className={styles.error}>{deleteError}</div>}

            <ul className={styles.list}>
                {data.data.map((spec) => (
                    <li key={spec.id} className={styles.listItem}>
                        <label className={styles.checkbox}>
                            <input
                                type="checkbox"
                                checked={selectedIds.has(spec.id)}
                                onChange={(e) =>
                                    toggleSelect(spec.id, e.target.checked)
                                }
                            />
                        </label>

                        <Link
                            to={`${spec.id}`}
                            className={styles.item}
                        >
                            {spec.imageSrc && (
                                <img
                                    src={spec.imageSrc}
                                    alt={spec.title}
                                    className={styles.image}
                                />
                            )}
                            <div className={styles.info}>
                                <h3>{spec.title}</h3>
                                <p>{spec.description}</p>
                                <span className={styles.meta}>
                                    Создано{" "}
                                    {new Date(spec.createdAt).toLocaleDateString("ru-RU")}
                                    {" "}· {spec.createdBy?.username}
                                </span>
                            </div>
                        </Link>
                    </li>
                ))}
                {data.data.length === 0 && (
                    <li className={styles.empty}>Ничего не найдено</li>
                )}
            </ul>

            <Pagination
                page={page}
                totalPages={totalPages}
                onChange={(p) => updateParams({ page: p })}
            />

            <ConfirmModal
                open={isConfirmOpen}
                title="Удалить специальности?"
                message={`Будет удалено ${selectedIds.size} ${
                    selectedIds.size === 1 ? "специальность" : "специальностей"
                }. Это действие нельзя отменить.`}
                isConfirmLoading={isDeleting}
                onConfirm={handleConfirmDelete}
                onCancel={() => setIsConfirmOpen(false)}
            />
        </div>
    );
}

export default Specializations;
