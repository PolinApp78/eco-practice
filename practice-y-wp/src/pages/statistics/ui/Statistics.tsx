import styles from "./Statistics.module.scss";

import { useAppSelector } from "@/shared/lib/redux/hooks";
import { selectFilters } from "@/features/filters";
import { selectAnswers } from "@/features/quiz";
import { useGetQuestionsQuery } from "@/entities/question/api";
import { Link } from "react-router-dom";
import { useZonePrefix } from "@/shared/lib/hooks/useZonePrefix";

function Statistics() {
    const {
        selectedSpecializationId,
        selectedSkillId,
        selectedComplexity,
        questionsCount,
    } = useAppSelector(selectFilters);
    const answers = useAppSelector(selectAnswers);
    const zonePrefix = useZonePrefix();

    const { data, isFetching, error } = useGetQuestionsQuery({
        page: 1,
        limit: questionsCount,
        specializationId: selectedSpecializationId,
        skills: selectedSkillId,
        complexity: selectedComplexity,
    });

    const items = data?.items ?? [];

    const known = items.filter((q) => answers[q.id] === true).length;
    const unknown = items.filter((q) => answers[q.id] === false).length;
    const answered = known + unknown;
    const percent = answered ? Math.round((known / answered) * 100) : 0;

    const skillStats = new Map<number, { title: string; count: number }>();
    items.forEach((question) => {
        question.questionSkills?.forEach((skill) => {
            const entry = skillStats.get(skill.id) ?? { title: skill.title, count: 0 };
            entry.count += 1;
            skillStats.set(skill.id, entry);
        });
    });

    const skillList = [...skillStats.values()].sort((a, b) => b.count - a.count);

    const getBadge = (answer: boolean | undefined) => {
        if (answer === true) return { className: styles.badgeKnown, text: "Знаю" };
        if (answer === false) return { className: styles.badgeUnknown, text: "Не знаю" };
        return { className: styles.badgeNone, text: "Без ответа" };
    };

    return (
        <div className={styles.container}>
            {isFetching && <div>Загрузка статистики...</div>}
            {error && <div>Не удалось загрузить статистику</div>}

            {!isFetching && !error && (
                <>
                    <div className={styles.summary}>
                        <div className={styles.percentBlock}>
                            <span className={styles.percent}>{percent}%</span>
                            <span>вопросов знаете</span>
                        </div>
                        <div className={styles.counts}>
                            <span>
                                Знаю:{" "}
                                <span className={styles.knownCount}>{known}</span>
                            </span>
                            <span>
                                Не знаю:{" "}
                                <span className={styles.unknownCount}>{unknown}</span>
                            </span>
                            <span>
                                Без ответа:{" "}
                                <span className={styles.noneCount}>
                                    {items.length - answered}
                                </span>
                            </span>
                        </div>
                    </div>

                    <div className={styles.block}>
                        <h3>Навыки</h3>
                        {skillList.length > 0 ? (
                            <div className={styles.skillsList}>
                                {skillList.map((skill) => (
                                    <div key={skill.title} className={styles.skillItem}>
                                        <span className={styles.skillTitle}>
                                            {skill.title}
                                        </span>
                                        <span className={styles.skillCount}>
                                            {skill.count}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className={styles.empty}>
                                Нет данных — выберите специальность и запустите тренажер
                            </div>
                        )}
                    </div>

                    <div className={styles.block}>
                        <h3>Вопросы</h3>
                        {items.length > 0 ? (
                            <div className={styles.questionList}>
                                {items.map((question) => {
                                    const badge = getBadge(answers[question.id]);
                                    return (
                                        <div
                                            key={question.id}
                                            className={styles.questionRow}
                                        >
                                            <Link
                                                to={`${zonePrefix}/questions/${question.id}`}
                                                className={styles.questionLink}
                                            >
                                                {question.title}
                                            </Link>
                                            <span className={`${styles.badge} ${badge.className}`}>
                                                {badge.text}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className={styles.empty}>
                                Нет вопросов под текущие фильтры
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default Statistics;


