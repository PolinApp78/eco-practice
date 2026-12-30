import styles from "./Questions.module.scss";
import QuestionItem from "./QuestionCard";
import markerImg from "../../../images/q-marker.svg";
import settingsImg from "../../../images/settings.svg";
import arrowShow from "../../../images/arrowShow.svg";
import arrowHide from "../../../images/arrowHide.svg";

import { Pagination } from "@/shared/ui/pagination/Pagination";

import type { Question } from "../model/types";

interface QuestionsProps {
    questions?: Question[];
    currentPage: number;
    totalPages: number;
    goToPage: (page: number) => void;
}

function Questions({
                       questions = [],
                       currentPage,
                       totalPages,
                       goToPage,
                   }: QuestionsProps) {
    const pageIds = questions.map((q) => q.id);

    return (
        <div className={styles.questionContainer}>
            <div className={styles.qList}>
                <h2>Вопросы React, JavaScript</h2>

                {questions.length > 0 ? (
                    <>
                        {questions.map((question) => (
                            <QuestionItem
                                key={question.id}
                                item={question}
                                pageIds={pageIds}
                                markerImg={markerImg}
                                settingsImg={settingsImg}
                                arrowShow={arrowShow}
                                arrowHide={arrowHide}
                            />
                        ))}

                        <Pagination
                            page={currentPage}
                            totalPages={totalPages}
                            onChange={goToPage}
                        />
                    </>
                ) : (
                    <div className={styles.empty}>Вопросов не найдено</div>
                )}
            </div>
        </div>
    );
}

export default Questions;

