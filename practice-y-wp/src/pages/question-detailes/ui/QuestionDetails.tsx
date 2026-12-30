import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useGetQuestionByIdQuery } from "../../../entities/question/api/apiQuestions";
import { skipToken } from "@reduxjs/toolkit/query/react";

import parse from "html-react-parser";
import DOMPurify from "dompurify";

import longAnsw from "../../../images/longAnsw.svg";

import styles from "./QuestionDetails.module.scss";

interface QuestionDetailsState {
    ids?: number[];
}

function QuestionDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const location = useLocation();

    const ids = (location.state as QuestionDetailsState | null)?.ids ?? [];
    const numericId = Number(id);
    const hasValidId = Number.isInteger(numericId) && numericId > 0;
    const currentIndex = hasValidId ? ids.indexOf(numericId) : -1;
    const hasPosition = currentIndex !== -1;

    const prevId = hasPosition && currentIndex > 0 ? ids[currentIndex - 1] : null;
    const nextId = hasPosition && currentIndex < ids.length - 1 ? ids[currentIndex + 1] : null;

    const { data: question, isFetching, error } = useGetQuestionByIdQuery(
        hasValidId ? numericId : skipToken,
    );


    const goToQuestion = (questionId: number) => {
        const segments = location.pathname.split("/").filter(Boolean);
        segments[segments.length - 1] = String(questionId);
        navigate(`/${segments.join("/")}`, { state: { ids } });
    };

    if (isFetching) return <div className={styles.loading}>Загрузка...</div>;

    if (error) {
        return (
            <div className={styles.error}>
                Произошла ошибка при загрузке вопроса
                <div>
                    <button className={styles.backLink} onClick={() => navigate(-1)}>
                        ← Назад
                    </button>
                </div>
            </div>
        );
    }

    if (!question) {
        return (
            <div className={styles.error}>
                Вопрос не найден
                <div>
                    <button className={styles.backLink} onClick={() => navigate(-1)}>
                        ← Назад
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.rowContainer}>
            <div className={styles.container}>
                <div className={styles.rowContentContainer}>
                    <img src={longAnsw} alt="" />
                    <h3>{question.title}</h3>
                </div>

                <div className={styles.navButtons}>
                    <button
                        className={styles.navBtn}
                        disabled={!prevId}
                        onClick={() => prevId && goToQuestion(prevId)}
                    >
                        ← Предыдущий
                    </button>

                    <button
                        className={styles.navBtn}
                        disabled={!nextId}
                        onClick={() => nextId && goToQuestion(nextId)}
                    >
                        Следующий →
                    </button>
                </div>

                <div className={styles.contentContainer}>
                    <div className={styles.shortAnswer}>
                        <h3>Короткий ответ</h3>
                        {parse(DOMPurify.sanitize(question.shortAnswer || ""))}
                    </div>

                    <div className={styles.longAnswer}>
                        <h3>Развернутый ответ</h3>
                        {parse(DOMPurify.sanitize(question.longAnswer || ""))}
                    </div>
                </div>

                <button className={styles.backLink} onClick={() => navigate(-1)}>
                    ← Назад
                </button>
            </div>

            <div className={styles.wrapper}>
                <div className={styles.skillsContainer}>
                    <div className={styles.container}>
                        <h3 className={styles.skillTitle}>Уровень:</h3>

                        <div className={styles.skillsRowContainer}>
                            <div className={styles.rank}>
                                Рейтинг: <span className={styles.rankNumber}>{question.rate}</span>
                            </div>
                            <div className={styles.rank}>
                                Сложность: <span className={styles.rankNumber}>{question.complexity}</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.container}>
                        <h3 className={styles.skillTitle}>Навыки:</h3>

                        <div className={styles.skillsRowContainer}>
                            {question.questionSkills?.map((skill) => (
                                <div key={skill.id} className={styles.skillsItem}>
                                    {skill.title}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.container}>
                        <h3 className={styles.skillTitle}>Ключевые слова:</h3>

                        <div className={styles.skillsRowContainer}>
                            {question.keywords?.map((keyword) => (
                                <div key={keyword} className={styles.keywords}>
                                    #{keyword}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuestionDetails;

