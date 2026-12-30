import { useNavigate } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { toggleQuestion } from '@/features/questions-accordion/model/questionsSlice';

import styles from './Questions.module.scss';

import parse from 'html-react-parser';
import DOMPurify from 'dompurify';

import btnShowMore from "@/images/btnShowMore.svg";

import type { Question } from '../model/types';

interface QuestionProps {
    item: Question;
    pageIds?: number[];
    markerImg: string;
    settingsImg: string;
    arrowShow: string;
    arrowHide: string;
}

function QuestionCard({ item, pageIds = [], markerImg, settingsImg, arrowShow, arrowHide }: QuestionProps) {
    const dispatch = useAppDispatch();
    const isOpen = useAppSelector((state) => state.questions.openIds.includes(item.id));
    const navigate = useNavigate();

    const goToDetails = () => {
        //navigate(`/questions/${item.id}`, { state: { ids: pageIds } });
        navigate(`${item.id}`, { state: { ids: pageIds } });
    };

    return (
        <div>
            <div className={styles.containerRow} onClick={() => dispatch(toggleQuestion(item.id))}>
                <div className={styles.container}>
                    <img src={markerImg} alt="marker" />
                    <p className={styles.question}>{item?.title}</p>
                </div>

                <div className={styles.container}>
                    <img
                        src={isOpen ? arrowHide : arrowShow}
                        alt={isOpen ? 'скрыть описание' : 'показать описание'}
                        className={styles.arrow}
                    />
                </div>
            </div>

            <div className={`${styles.accordion} ${isOpen ? '' : styles.accordionHidden}`}>
                <div className={styles.accordionInner}>
                    <div className={styles.content}>
                        <div className={styles.sbContainer}>
                            <div className={styles.container}>
                                <div className={styles.rank}>
                                    Рейтинг: <span className={styles.rankNumber}>{item?.rate}</span>
                                </div>
                                <div className={styles.rank}>
                                    Сложность: <span className={styles.rankNumber}>{item?.complexity}</span>
                                </div>
                            </div>
                            <img src={settingsImg} alt="settings" className={styles.icon} />
                        </div>

                        <div className={styles.textContent}>
                            {parse(DOMPurify.sanitize(item?.shortAnswer || ''))}
                        </div>

                        <div className={styles.showMore} onClick={goToDetails}>
                            <div>Подробнее</div>
                            <img className={styles.showMoreArrow} src={btnShowMore} alt="show more" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuestionCard;


