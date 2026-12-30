import styles from "./Skills.module.scss";

import type { NamedEntity } from "@/entities/question/model/types";

interface SpecialListProps {
    item: NamedEntity;
    isActive?: boolean;
    onClick?: () => void;
}

function SpecialList({ item, isActive = false, onClick }: SpecialListProps) {
    return (
        <ul className={`${styles.item} ${isActive ? styles.itemActive : ""}`}>
            <li
                className={`${styles.specialities} ${isActive ? styles.itemActive : ""}`}
                onClick={onClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onClick?.();
                    }
                }}
            >
                {item.title}
            </li>
        </ul>
    );
}

export default SpecialList;

