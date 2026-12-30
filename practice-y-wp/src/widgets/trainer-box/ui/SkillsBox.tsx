// import styles from "./Skills.module.scss";
// import Skills from "./Skills";
// import Complexity from "./Complexity";
// import Rating from "./Rating";
// import KeyWordsSearch from "./KeyWordsSearch";
//
// import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
// import {
//     selectFilters,
//     setSpecialization,
//     setSkill,
//     setComplexity,
//     setRate,
//     setSearch,
//     resetFilters,
// } from "@/features/filters/model/filtersSlice";
//
// import type { Specialization, Skill } from "@/entities/question/model/types";
//
// interface SkillsBoxProps {
//     skillsItems: Skill[];
//     specialItems: Specialization[];
//     ratings: number[];
//     complexity: string[];
// }
//
// function SkillsBox({ skillsItems, specialItems, ratings, complexity }: SkillsBoxProps) {
//     const dispatch = useAppDispatch();
//     const {
//         selectedSpecializationId,
//         selectedSkillId,
//         selectedComplexity,
//         selectedRate,
//         searchValue,
//     } = useAppSelector(selectFilters);
//
//     return (
//         <div className={styles.skillContainer}>
//             <div className={styles.box}>
//                 <div>
//                     <KeyWordsSearch
//                         value={searchValue}
//                         onChange={(value) => dispatch(setSearch(value))}
//                     />
//                 </div>
//
//                 <div>
//                     <h6>Специализация</h6>
//                     <Skills
//                         listKey="specializations"
//                         items={specialItems}
//                         selectedId={selectedSpecializationId}
//                         onSelect={(id) =>
//                             dispatch(setSpecialization(id === selectedSpecializationId ? null : id))
//                         }
//                     />
//                 </div>
//
//                 <div>
//                     <h6>Навыки</h6>
//                     <Skills
//                         listKey="skills"
//                         items={skillsItems}
//                         selectedId={selectedSkillId}
//                         onSelect={(id) =>
//                             dispatch(setSkill(id === selectedSkillId ? null : id))
//                         }
//                     />
//                 </div>
//
//                 <div>
//                     <h6>Уровень сложности</h6>
//                     <Complexity
//                         complexity={complexity}
//                         selectedComplexity={selectedComplexity}
//                         onSelect={(value) =>
//                             dispatch(setComplexity(value === selectedComplexity ? null : value))
//                         }
//                     />
//                 </div>
//
//                 <div>
//                     <h6>Рейтинг</h6>
//                     <Rating
//                         ratings={ratings}
//                         selectedRate={selectedRate}
//                         onSelect={(rate) =>
//                             dispatch(setRate(rate === selectedRate ? null : rate))
//                         }
//                     />
//                 </div>
//
//                 <div>
//                     <button
//                         className={styles.resetBtn}
//                         onClick={() => dispatch(resetFilters())}
//                     >
//                         Сбросить фильтры
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }
//
// export default SkillsBox;
//
