
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { toggleSkillsList, selectIsListExpanded } from "@/features/skills-menu/model/uiSlice";

import SpecialList from "./SpecialList";
import styles from "./Skills.module.scss";

import type { NamedEntity } from "@/entities/question/model/types";

interface SkillsProps {
    listKey: string;
    items?: NamedEntity[];
    selectedId?: number | null;
    onSelect?: (id: number) => void;
}

const VISIBLE_COUNT = 4;

function Skills({ listKey, items = [], selectedId = null, onSelect }: SkillsProps) {
    const dispatch = useAppDispatch();
    const isExpanded = useAppSelector(selectIsListExpanded(listKey));

    if (items.length === 0) {
        return <div className={styles.empty}>Нет специализаций</div>;
    }

    const visibleItems = isExpanded ? items : items.slice(0, VISIBLE_COUNT);
    const hasHidden = items.length > VISIBLE_COUNT;

    return (
        <div>
            {visibleItems.map((item) => (
                <SpecialList
                    key={item.id}
                    item={item}
                    isActive={item.id === selectedId}
                    onClick={onSelect ? () => onSelect(item.id) : undefined}
                />
            ))}

            {hasHidden && (
                <button
                    className={styles.showSkills}
                    onClick={() => dispatch(toggleSkillsList(listKey))}
                >
                    {isExpanded ? "Свернуть" : "Посмотреть все"}
                </button>
            )}
        </div>
    );
}

export default Skills;

