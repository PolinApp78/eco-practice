import { QuestionsBoard } from "@/widgets/questions-board";

import { useQuestionsData } from "@/features/questions";

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";


import styles from "./Questions.module.scss";



function isFetchBaseQueryError(error: unknown): error is FetchBaseQueryError {
    return (
        typeof error === "object" &&
        error !== null &&
        "status" in error
    );
}

function QListPage() {
    const {
        questions,
        totalPages,
        specializations,
        skills,
        loading,
        error,
    } = useQuestionsData();

    if (loading) {
        return <div className={styles.loading}>Загрузка...</div>;
    }

    if (error) {
        let errorText = "Неизвестная ошибка";

        if (isFetchBaseQueryError(error)) {
            errorText = `Ошибка ${error.status}`;
        } else if ("message" in error && typeof error.message === "string") {
            errorText = error.message;
        }

        return (
            <div className={styles.error}>
                Произошла ошибка при загрузке данных: {errorText}
            </div>
        );
    }

    return (
        <QuestionsBoard
            questions={questions}
            totalPages={totalPages}
            specializations={specializations}
            skills={skills}
        />
    );
}

export default QListPage;


