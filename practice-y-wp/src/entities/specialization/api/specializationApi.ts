import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithReauth } from "@/shared/api/baseQuery";
import type {
    SpecializationsResponse,
    Specialization,
} from "../model/types";

export interface GetSpecializationsParams {
    page?: number;
    limit?: number;
    title?: string;

}

export interface CreateSpecializationRequest {
    title: string;
    slug: string;
    description: string;
    imageSrc?: string;
    skillIds?: number[];
}



export const specializationApi = createApi({
    reducerPath: "specializationApi",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["Specialization"],
    endpoints: (builder) => ({
        getSpecializations: builder.query<
            SpecializationsResponse,
            GetSpecializationsParams
        >({
            query: (params) => ({
                url: "/specializations",
                method: "GET",
                params,
            }),
            providesTags: ["Specialization"],
        }),
        getSpecialization: builder.query<Specialization, number>({
            query: (id) => `/specializations/${id}`,
            providesTags: (_result, _error, id) => [
                { type: "Specialization", id },
            ],
        }),

        updateSpecialization: builder.mutation<
            Specialization,
            { id: number; body: Partial<Specialization> }
        >({
            query: ({ id, body }) => ({
                url: `/specializations/${id}`,
                method: "PATCH",
                body,
            }),
            invalidatesTags: (_r, _e, { id }) => [
                { type: "Specialization", id },
                "Specialization",
            ],
        }),

        deleteSpecialization: builder.mutation<void, number>({
            query: (id) => ({ url: `/specializations/${id}`, method: "DELETE" }),
            invalidatesTags: ["Specialization"],
        }),

        createSpecialization: builder.mutation<
            Specialization,
            CreateSpecializationRequest
        >({
            query: (body) => ({
                url: "/specializations",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Specialization"],
        }),

    }),
});

export const { useGetSpecializationsQuery, useGetSpecializationQuery, useUpdateSpecializationMutation, useDeleteSpecializationMutation, useCreateSpecializationMutation } =
    specializationApi;
