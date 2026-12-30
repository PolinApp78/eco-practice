import { useNavigate } from "react-router-dom";

import styles from "./Trainer.module.scss";

import Skills from "@/widgets/trainer-box/ui/Skills";
import Complexity from "@/widgets/trainer-box/ui/Complexity";
import { useZonePrefix } from "@/shared/lib/hooks/useZonePrefix";
import { useAppDispatch, useAppSelector } from "@/shared/lib/redux/hooks";
import {
    selectFilters,
    setSpecialization, setSkill, setComplexity,
    setMode, setQuestionsCount,
} from "@/features/filters";
import {
    useGetSpecializationsQuery,
    useGetSkillsQuery,
    useGetQuestionsQuery,
} from "@/entities/question/api";
import type { TrainingMode } from "@/entities/question/model/types";

import { resetQuiz } from "@/features/quiz";

const MODES: {
    value: TrainingMode;
    label: string;
    available: boolean;
}[] = [
    { value: "repeat", label: "Повторение", available: false },
    { value: "new", label: "Только новые", available: false },
    { value: "random", label: "Случайные", available: true },
];

const COMPLEXITY = ["1-3", "4-6", "7-8", "9-10"];

function Trainer() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const {
        selectedSpecializationId,
        selectedSkillId,
        selectedComplexity,
        selectedMode,
        questionsCount,
    } = useAppSelector(selectFilters);

    const { data: specializations = [] } = useGetSpecializationsQuery();
    const { data: skills = [] } = useGetSkillsQuery();

    const zonePrefix = useZonePrefix();

    const handleStart = () => {
        dispatch(resetQuiz());
        navigate(`${zonePrefix}/quiz`);
    };

    return (
        <div className={styles.optionsContainer}>
            <div className={styles.trainer}>
                <div>
                    <h6>Специализация</h6>
                    <Skills
                        listKey="specializations"
                        items={specializations}
                        selectedId={selectedSpecializationId}
                        onSelect={(id) =>
                            dispatch(setSpecialization(id === selectedSpecializationId ? null : id))
                        }
                    />
                </div>

                <div>
                    <h6>Навыки</h6>
                    <Skills
                        listKey="skills"
                        items={skills}
                        selectedId={selectedSkillId}
                        onSelect={(id) =>
                            dispatch(setSkill(id === selectedSkillId ? null : id))
                        }
                    />
                </div>

                <div>
                    <h6>Уровень сложности</h6>
                    <Complexity
                        complexity={COMPLEXITY}
                        selectedComplexity={selectedComplexity}
                        onSelect={(value) =>
                            dispatch(setComplexity(value === selectedComplexity ? null : value))
                        }
                    />
                </div>

                <div>
                    <h6>Выбрать режим</h6>
                    {MODES.map((mode) => (
                        <button
                            key={mode.value}
                            className={selectedMode === mode.value ? styles.modeActive : ""}
                            disabled={!mode.available}
                            title={!mode.available ? "Доступно только авторизованным пользователям" : undefined}
                            onClick={() =>
                                dispatch(setMode(selectedMode === mode.value ? null : mode.value))
                            }
                        >
                            {mode.label}
                            {!mode.available && <span className={styles.modeLock}>🔒</span>}
                        </button>
                    ))}
                </div>

                <div>
                    <h6>Количество вопросов</h6>
                    <input
                        type="number"
                        min={1}
                        max={50}
                        value={questionsCount}
                        onChange={(e) => dispatch(setQuestionsCount(Number(e.target.value)))}
                    />
                </div>

                <div className={styles.bntContainer}>
                    <button className={styles.btnStart} onClick={handleStart}>
                        Начать
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Trainer;


