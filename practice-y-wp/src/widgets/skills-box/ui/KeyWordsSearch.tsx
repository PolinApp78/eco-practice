import styles from "./Skills.module.scss";

interface KeyWordsSearchProps {
    value?: string;
    onChange?: (value: string) => void;
}

function KeyWordsSearch({ value = "", onChange }: KeyWordsSearchProps) {
    return (
        <div>
            <input
                type="text"
                placeholder="Введите запрос..."
                className={styles.input}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
        </div>
    );
}

export default KeyWordsSearch;

