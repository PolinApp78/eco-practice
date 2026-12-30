import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type TrainingMode = 'repeat' | 'new' | 'random';

export interface FiltersState {
    selectedSpecializationId: number | null;
    selectedSkillId: number | null;
    selectedComplexity: string | null;
    selectedRate: number | null;
    searchValue: string;
    currentPage: number;
    selectedMode: TrainingMode | null;
    questionsCount: number;

}

const initialState: FiltersState = {
    selectedSpecializationId: null,
    selectedSkillId: null,
    selectedComplexity: null,
    selectedRate: null,
    searchValue: '',
    currentPage: 1,
    selectedMode: null,
    questionsCount: 10,
};

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setSpecialization: (state, action: PayloadAction<number | null>) => {
            state.selectedSpecializationId = action.payload;
            state.currentPage = 1;
        },
        setSkill: (state, action: PayloadAction<number | null>) => {
            state.selectedSkillId = action.payload;
            state.currentPage = 1;
        },
        setComplexity: (state, action: PayloadAction<string | null>) => {
            state.selectedComplexity = action.payload;
            state.currentPage = 1;
        },
        setRate: (state, action: PayloadAction<number | null>) => {
            state.selectedRate = action.payload;
            state.currentPage = 1;
        },
        setSearch: (state, action: PayloadAction<string>) => {
            state.searchValue = action.payload;
            state.currentPage = 1;
        },
        setPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },

        resetFilters: () => initialState,
        setMode: (state, action: PayloadAction<TrainingMode | null>) => {
            state.selectedMode = action.payload;
        },
        setQuestionsCount: (state, action: PayloadAction<number>) => {
            state.questionsCount = action.payload;
        },
    },
});

export const {
    setSpecialization, setSkill, setComplexity, setRate,
    setSearch, setPage, resetFilters, setMode, setQuestionsCount,
} = filtersSlice.actions;


export const selectFilters = (state: { filters: FiltersState }) => state.filters;

export const selectCurrentPage = (state: { filters: FiltersState }) => state.filters.currentPage;

export default filtersSlice.reducer;
export const filtersReducer = filtersSlice.reducer;

