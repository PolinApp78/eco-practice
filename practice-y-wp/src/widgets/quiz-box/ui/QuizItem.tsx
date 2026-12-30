import { useAppDispatch, useAppSelector } from "@/shared/lib/redux/hooks";
import { markAnswer, selectAnswers } from "@/features/quiz";


import styles from "./QuizCard.module.scss";
import quiz from "../../../images/quiz.svg";
import learned from "../../../images/learned.svg";
import newQ from "../../../images/new.svg";

import next from "../../../images/next.svg";
import back from "../../../images/back.svg";

import type { Question } from "@/entities/question/model/types";


interface QuizItemProps {
    item: Question;
    current: number;
    total: number;
    onPrev: () => void;
    onNext: () => void;
    isPrevDisabled: boolean;
    isNextDisabled: boolean;
    onShowAnswer: () => void;
    onComplete: () => void;
}

function QuizItem({
                      item,
                      current,
                      total,
                      onPrev,
                      onNext,
                      isPrevDisabled,
                      isNextDisabled,
                      onShowAnswer,
                      onComplete

                  }: QuizItemProps) {


    const dispatch = useAppDispatch();
    const answers = useAppSelector(selectAnswers);




    return (
        <div className={styles.containerColumn}>
            <div className={styles.containerBtn}>
                <div className={styles.containerRow}>

                    <button className={styles.btnNext} onClick={onPrev} disabled={isPrevDisabled}>
                        <img className={styles.next} src={back} alt="" /> Назад
                    </button>
                </div>

                <span className={styles.counter}>
                    {current} / {total}
                </span>

                <div className={styles.containerRow}>
                    <button className={styles.btnNext} onClick={onNext} disabled={isNextDisabled}>
                        Далее <img className={styles.next} src={next} alt="" />
                    </button>

                </div>
            </div>

            <div className={styles.containerRow}>

                <div className={styles.containerSB}>

                    <div className={styles.containerColumn}>
                        <p className={styles.quizItem}>
                            {item.title}
                        </p>

                        <button className={styles.showAnswer} onClick={onShowAnswer}>Посмотреть ответ</button>
                    </div>

                    <div className={styles.container}>


                        <div className={styles.containerRow}>
                            <img className={styles.learned} src={newQ} alt="" />
                            <button
                                className={answers[item.id] === false ? styles.unlearnedBtnActive : styles.unlearnedBtn}
                                onClick={() => dispatch(markAnswer({ id: item.id, knows: false }))}
                            >
                                Не знаю
                            </button>
                        </div>
                        <div className={styles.containerRow}>
                            <img className={styles.learned} src={learned} alt="" />
                            <button
                                className={answers[item.id] === true ? styles.learnedBtnActive : styles.learnedBtn}
                                onClick={() => dispatch(markAnswer({ id: item.id, knows: true }))}
                            >
                                Знаю
                            </button>
                        </div>


                    </div>

                </div>


                <div className={styles.container}>
                    <img src={quiz}/>
                </div>

            </div>

            <div className={styles.complete}>


                <button className={styles.completeBtn} onClick={onComplete}>Завершить</button>

            </div>
        </div>
    );
}

export default QuizItem;

