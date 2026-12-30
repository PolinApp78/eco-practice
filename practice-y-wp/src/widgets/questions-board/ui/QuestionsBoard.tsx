import Questions from "@/entities/question/ui/Questions";
import SkillsBox from "@/widgets/skills-box/ui/SkillsBox";

import styles from "./Questions.module.scss";

import { useAppDispatch, useAppSelector } from "@/shared/lib/redux/hooks";
import { selectFilters, selectCurrentPage, setPage } from "@/features/filters";
import { closeSkillsMenu } from "@/features/skills-menu";

import type { Question, Specialization, Skill } from "@/entities/question/model/types";

const complexity: string[] = ["1-3", "4-6", "7-8", "9-10"];
const ratings: number[] = [1, 2, 3, 4, 5];

interface QuestionsBoardProps {
    questions: Question[];
    totalPages: number;
    specializations: Specialization[];
    skills: Skill[];
}

function QuestionsBoard({ questions, totalPages, specializations, skills }: QuestionsBoardProps) {
    const dispatch = useAppDispatch();
    const currentPage = useAppSelector(selectCurrentPage);
    const isSkillsMenuOpen = useAppSelector((state) => state.ui.isSkillsMenuOpen);

    const hasSidebar = specializations.length > 0 && skills.length > 0;

    return (
        <div className={styles.mainContainerRow}>
            <Questions
                questions={questions}
                currentPage={currentPage}
                totalPages={totalPages}
                goToPage={(page) => dispatch(setPage(page))}
            />

            {hasSidebar && (
                <>
                    <div
                        className={`${styles.sidebarOverlay} ${isSkillsMenuOpen ? styles.sidebarOverlayOpen : ''}`}
                        onClick={() => dispatch(closeSkillsMenu())}
                    />
                    <div className={`${styles.sidebar} ${isSkillsMenuOpen ? styles.sidebarOpen : ''}`}>
                        <button
                            className={styles.closeMenu}
                            onClick={() => dispatch(closeSkillsMenu())}
                            aria-label="Закрыть меню"
                        >
                            ×
                        </button>
                        <SkillsBox
                            specialItems={specializations}
                            skillsItems={skills}
                            complexity={complexity}
                            ratings={ratings}
                        />
                    </div>
                </>
            )}
        </div>
    );
}

export { QuestionsBoard };


