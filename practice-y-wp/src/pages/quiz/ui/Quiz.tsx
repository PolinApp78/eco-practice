import styles from "./Quiz.module.scss";

import { useAppSelector } from "@/shared/lib/redux/hooks";
import { selectFilters } from "@/features/filters";
import { useGetQuestionsQuery } from "@/entities/question/api";
import QuizItem from "@/widgets/quiz-box/ui/QuizItem";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useZonePrefix } from "@/shared/lib/hooks/useZonePrefix";

function Quiz() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const zonePrefix = useZonePrefix();
    const currentIndex = Number(searchParams.get("question")) || 0;

    const setCurrentIndex = (updater: (i: number) => number) => {
        setSearchParams({ question: String(updater(currentIndex)) }, { replace: true });
    };

    const {
        selectedSpecializationId,
        selectedSkillId,
        selectedComplexity,
        questionsCount,
    } = useAppSelector(selectFilters);

    const { data, isFetching, error } = useGetQuestionsQuery({
        page: 1,
        limit: questionsCount,
        specializationId: selectedSpecializationId,
        skills: selectedSkillId,
        complexity: selectedComplexity,
    });

    const items = data?.items ?? [];
    const currentQuestion = items[currentIndex];

    const ids = items.map((question) => question.id);

    const handleShowAnswer = (questionId: number) => {
        navigate(`${zonePrefix}/questions/${questionId}`, { state: { ids } });
    };

    const handleComplete = () => {
        navigate(`${zonePrefix}/statistics`);
    };

    return (
        <div className={styles.quizContainer}>
            <div className={styles.quiz}>
                {isFetching && <div>Загрузка вопросов...</div>}
                {error && <div>Не удалось загрузить вопросы</div>}
                {!isFetching && !error && !currentQuestion && (
                    <div>Вопросы не найдены. Вернитесь в тренажёр и настройте фильтры.</div>
                )}
                {currentQuestion && (
                    <QuizItem
                        item={currentQuestion}
                        current={currentIndex + 1}
                        total={items.length}
                        onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                        onNext={() => setCurrentIndex((i) => Math.min(items.length - 1, i + 1))}
                        isPrevDisabled={currentIndex === 0}
                        isNextDisabled={currentIndex === items.length - 1}
                        onShowAnswer={() => handleShowAnswer(currentQuestion.id)}
                        onComplete={handleComplete}
                    />
                )}
            </div>
        </div>
    );
}

export default Quiz;
