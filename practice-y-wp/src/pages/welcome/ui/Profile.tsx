import { skipToken } from "@reduxjs/toolkit/query";
import { Link } from "react-router-dom";

import styles from "./Profile.module.scss";
import { useGetMeQuery } from "@/entities/user/api/userApi";
import { useAuthUser } from "@/features/auth/lib/useAuthUser";
import { useGetSpecializationsQuery } from "@/entities/specialization/api/specializationApi";

function Profile() {
    const { user } = useAuthUser();

    const activeProfile =
        user?.profiles?.find((p) => p.isActive) ?? user?.profiles?.[0];

    const { data: me } = useGetMeQuery(
        user?.id ? { id: user.id } : skipToken,
    );

    const { data: specializationsData } = useGetSpecializationsQuery({
        page: 1,
        limit: 100,
    });

    const specialization = specializationsData?.data?.find(
        (spec) => spec.id === activeProfile?.specializationId,
    );

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1>Мой профиль</h1>

                <Link to="/profile/edit" className={styles.editBtn}>
                    Редактировать
                </Link>
            </div>

            <dl className={styles.info}>
                <div>
                    <dt>Имя пользователя</dt>
                    <dd>{me?.username || "—"}</dd>
                </div>
                <div>
                    <dt>Email</dt>
                    <dd>{me?.email || "—"}</dd>
                </div>
                <div>
                    <dt>Специализация</dt>
                    <dd>{specialization?.title || "Специализация не выбрана"}</dd>
                </div>
            </dl>

            <section className={styles.card}>
                <h2>Обо мне</h2>
                <p>{activeProfile?.description || "Расскажите о себе в настройках профиля"}</p>
            </section>

            <section className={styles.card}>
                <h2>Навыки</h2>
                <ul className={styles.skills}>
                    {activeProfile?.profileSkills?.length ? (
                        activeProfile.profileSkills.map((skill) => (
                            <li key={skill.id} className={styles.skillItem}>
                                {skill.title}
                            </li>
                        ))
                    ) : (
                        <li>Навыки пока не добавлены</li>
                    )}
                </ul>
            </section>
        </div>
    );
}

export default Profile;
