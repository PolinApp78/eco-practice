export interface NamedEntity {
    id: number;
    title: string;
}

export interface Specialization extends NamedEntity {


}

export interface Skill extends NamedEntity {
    description: string;
    imageSrc: string;
    createdAt: string;
    updatedAt: string;
}


export interface Question {
    id: number;
    title: string;
    shortAnswer: string;
    longAnswer: string;
    rate: number;
    complexity: number;
    keywords: string[];
    questionSkills: Skill[];
    questionSpecializations: Specialization[];
}


export interface QuestionsRawResponse {
    data: Question[] | null;
    total?: number | string;
    page?: number | string;
    limit?: number | string;
}


export interface QuestionsResult {
    items: Question[];
    total: number;
    page: number;
    limit: number;
}


export interface QuestionsQueryArgs {
    page?: number;
    limit?: number;
    specializationId?: number | null;
    skills?: number | null;
    complexity?: string | null;
    rate?: number | null;
    keywords?: string;
    mode?: TrainingMode | null;
}


export type TrainingMode = "repeat" | "new" | "random";

export interface QuizItem extends Question {
   // learned?: boolean;

}
