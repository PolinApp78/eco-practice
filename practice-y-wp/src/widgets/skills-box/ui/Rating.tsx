import styles from "./Skills.module.scss";

interface RatingsProps {
    ratings: number[];
    selectedRate?: number | null;
    onSelect?: (value: number) => void;
}

function Ratings({ ratings, selectedRate = null, onSelect }: RatingsProps) {
    return (
        <div className={styles.containerRow}>
            {ratings.map((el) => (
                <div
                    key={el}
                    className={`${styles.skillsItem} ${el === selectedRate ? styles.skillsItemActive : ""}`}
                    onClick={onSelect ? () => onSelect(el) : undefined}
                >
                    {el}
                </div>
            ))}
        </div>
    );
}

export default Ratings;

