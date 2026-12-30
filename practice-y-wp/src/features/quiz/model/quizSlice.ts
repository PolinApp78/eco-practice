import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store/store";

interface QuizState {
    answers: Record<number, boolean>;
}

const initialState: QuizState = {
    answers: {},
};

const quizSlice = createSlice({
    name: "quiz",
    initialState,
    reducers: {
        markAnswer: (state, action: PayloadAction<{ id: number; knows: boolean }>) => {
            state.answers[action.payload.id] = action.payload.knows;
        },
        resetQuiz: (state) => {
            state.answers = {};
        },
    },
});

export const { markAnswer, resetQuiz } = quizSlice.actions;

export const selectAnswers = (state: RootState) => state.quiz.answers;

export default quizSlice.reducer;
