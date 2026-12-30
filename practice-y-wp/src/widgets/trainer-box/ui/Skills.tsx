

import SpecialList from "./SpecialList";
import styles from "./Skills.module.scss";
import type { NamedEntity } from "@/entities/question/model/types";

interface SkillsProps {
    listKey: string;
    items?: NamedEntity[];
    selectedId?: number | null;
    onSelect?: (id: number) => void;
}



function Skills({ listKey, items = [], selectedId = null, onSelect }: SkillsProps) {

    if (items.length === 0) {
        return <div className={styles.empty}>Нет специализаций</div>;
    }

    return (
        <div className={styles.containerRow}>

            {items.map((item) => (
                <SpecialList
                    key={item.id}
                    item={item}
                    isActive={item.id === selectedId}
                    onClick={onSelect ? () => onSelect(item.id) : undefined}
                />
            ))}

        </div>
    );
}

export default Skills;

