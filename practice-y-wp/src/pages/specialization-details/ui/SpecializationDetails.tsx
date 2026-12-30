import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import styles from "./SpecializationDetails.module.scss";

import { useAuthUser } from "@/features/auth/lib/useAuthUser";
import { ConfirmModal } from "@/shared/ui/confirm-modal/ConfirmModal";
import {
    useGetSpecializationQuery,
    useDeleteSpecializationMutation,
} from "@/entities/specialization/api/specializationApi";
import NotFound from "@/pages/not-found/ui/NotFound";

function SpecializationDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { isAdmin } = useAuthUser();

    const idNum = Number(id);
    const isIdValid = id !== undefined && Number.isInteger(idNum) && idNum > 0;

    const { data, isLoading, isError } = useGetSpecializationQuery(idNum, {
        skip: !isIdValid,
    });
    const [deleteSpecialization, { isLoading: isDeleting }] =
        useDeleteSpecializationMutation();

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const handleDelete = async () => {
        if (!id) return;
        setDeleteError("");
        try {
            await deleteSpecialization(idNum).unwrap();
            setIsConfirmOpen(false);
            navigate("..");
        } catch {
            setDeleteError("Не удалось удалить специальность. Попробуйте ещё раз.");
        }
    };

    if (!isIdValid) return <NotFound />;
    if (isLoading) return <div className={styles.page}>Загружаем...</div>;
    if (isError || !data) {
        return <div className={styles.page}>Специальность не найдена</div>;
    }

    return (
        <div className={styles.page}>
            <Link to=".." className={styles.back}>
                ← Ко всем специальностям
            </Link>

            <div className={styles.header}>
                <h1>{data.title}</h1>

                {isAdmin && (
                    <div className={styles.controls}>
                        <button
                            type="button"
                            className={styles.editBtn}
                            onClick={() => navigate(`../${idNum}/edit`)}
                        >
                            Редактировать
                        </button>
                        <button
                            type="button"
                            className={styles.deleteBtn}
                            onClick={() => setIsConfirmOpen(true)}
                        >
                            Удалить
                        </button>
                    </div>
                )}
            </div>

            {deleteError && <div className={styles.error}>{deleteError}</div>}

            {data.imageSrc && (
                <img src={data.imageSrc} alt={data.title} className={styles.image} />
            )}

            <p className={styles.description}>{data.description}</p>

            <dl className={styles.meta}>
                {/* ...как раньше */}
            </dl>

            <ConfirmModal
                open={isConfirmOpen}
                title="Удалить специальность?"
                message={`Специальность «${data.title}» будет удалена безвозвратно.`}
                isConfirmLoading={isDeleting}
                onConfirm={handleDelete}
                onCancel={() => setIsConfirmOpen(false)}
            />
        </div>
    );
}

export default SpecializationDetails;
