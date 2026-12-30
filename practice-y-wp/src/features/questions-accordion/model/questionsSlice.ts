import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store/store';

interface QuestionsState {
    openIds: number[];
}

const initialState: QuestionsState = { openIds: [] };

const questionsSlice = createSlice({
    name: 'questions',
    initialState,
    reducers: {
        toggleQuestion: (state, action: PayloadAction<number>) => {
            const id = action.payload;
            state.openIds = state.openIds.includes(id)
                ? state.openIds.filter((openId) => openId !== id)
                : [...state.openIds, id];
        },
        closeQuestion: (state, action: PayloadAction<number>) => {
            state.openIds = state.openIds.filter((openId) => openId !== action.payload);
        },
    },
});

export const { toggleQuestion, closeQuestion } = questionsSlice.actions;

export const questionsReducer = questionsSlice.reducer;

export const selectIsQuestionOpen = (state: RootState, id: number) =>
    state.questions.openIds.includes(id);


