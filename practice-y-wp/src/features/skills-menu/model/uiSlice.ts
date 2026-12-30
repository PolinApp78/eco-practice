import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
    isSkillsMenuOpen: boolean;
    expandedLists: Record<string, boolean>;
}

const initialState: UiState = {
    isSkillsMenuOpen: false,
    expandedLists: {},
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        openSkillsMenu: (state) => { state.isSkillsMenuOpen = true; },
        closeSkillsMenu: (state) => { state.isSkillsMenuOpen = false; },
        toggleSkillsMenu: (state) => { state.isSkillsMenuOpen = !state.isSkillsMenuOpen; },
        toggleSkillsList: (state, action: PayloadAction<string>) => {
            const key = action.payload;
            state.expandedLists[key] = !state.expandedLists[key];
        },
    },
});

export const { openSkillsMenu, closeSkillsMenu, toggleSkillsMenu, toggleSkillsList } = uiSlice.actions;


export const selectIsListExpanded = (key: string) => (state: { ui: UiState }) =>
    !!state.ui.expandedLists[key];

export const uiReducer = uiSlice.reducer;

