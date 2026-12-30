import { configureStore } from "@reduxjs/toolkit";

import { api } from "@/entities/question/api";
import { authApi } from "@/features/auth/api/authApi";

import { uiReducer } from "@/features/skills-menu";
import { questionsReducer } from "@/features/questions-accordion";
import { filtersReducer } from "@/features/filters";
import quizReducer from "@/features/quiz/model/quizSlice";
import {specializationApi} from "@/entities/specialization/api/specializationApi";
import {authSlice} from "@/features/auth/model/slice";
import {skillsApi} from "@/entities/skill/api/skillsApi";
import {userApi} from "@/entities/user/api/userApi";


export const store = configureStore({
    reducer: {
        [api.reducerPath]: api.reducer,
        ui: uiReducer,
        questions: questionsReducer,
        filters: filtersReducer,
        quiz: quizReducer,
        [authApi.reducerPath]: authApi.reducer,
        [authSlice.reducerPath]: authSlice.reducer,
        [specializationApi.reducerPath]: specializationApi.reducer,
        [skillsApi.reducerPath]: skillsApi.reducer,
        [userApi.reducerPath]: userApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware,
            authApi.middleware,
            specializationApi.middleware,
            skillsApi.middleware,
            userApi.middleware, ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


