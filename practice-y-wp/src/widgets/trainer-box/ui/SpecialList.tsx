import styles from "./Skills.module.scss";

import type { NamedEntity } from "@/entities/question/model/types";

interface SpecialListProps {
    item: NamedEntity;
    isActive?: boolean;
    onClick?: () => void;
}

function SpecialList({ item, isActive = false, onClick }: SpecialListProps) {
    return (


        <button
            className={`${styles.specialities} ${isActive ? styles.itemActive : ""}`}
            onClick={onClick}
        >
            {item.title}
        </button>
    );
}

export default SpecialList;

