import styles from "./Skills.module.scss";

interface ComplexityProps {
    complexity: string[];
    selectedComplexity?: string | null;
    onSelect?: (value: string) => void;
}

function Complexity({ complexity, selectedComplexity = null, onSelect }: ComplexityProps) {
    return (
        <div className={styles.containerRow}>
            {complexity.map((el) => (
                <div
                    key={el}
                    className={`${styles.skillsItem} ${el === selectedComplexity ? styles.skillsItemActive : ""}`}
                    onClick={onSelect ? () => onSelect(el) : undefined}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (onSelect && (e.key === "Enter" || e.key === " ")) {
                            e.preventDefault();
                            onSelect(el);
                        }
                    }}
                >
                    {el}
                </div>
            ))}
        </div>
    );
}

export default Complexity;

