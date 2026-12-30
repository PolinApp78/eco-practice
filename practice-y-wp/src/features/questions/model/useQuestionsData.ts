import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/shared/lib/redux/hooks";
import { useDebounce } from "@/shared/lib/hooks/useDebounce";
import { selectFilters, setPage } from "@/features/filters";
import {
    useGetQuestionsQuery,
    useGetSpecializationsQuery,
    useGetSkillsQuery,
} from "@/entities/question/api";

const PAGE_SIZE = 10;

export function useQuestionsData() {
    const dispatch = useAppDispatch();
    const [searchParams, setSearchParams] = useSearchParams();

    const {
        currentPage,
        selectedSpecializationId,
        selectedSkillId,
        selectedComplexity,
        selectedRate,
        searchValue,
    } = useAppSelector(selectFilters);


    const debouncedSearch = useDebounce(searchValue, 500);

    const { data, isFetching, error } = useGetQuestionsQuery({
        page: currentPage,
        limit: PAGE_SIZE,
        specializationId: selectedSpecializationId,
        skills: selectedSkillId,
        complexity: selectedComplexity,
        rate: selectedRate,
        keywords: debouncedSearch,
    });

    const { data: specializations = [] } = useGetSpecializationsQuery();
    const { data: skills = [] } = useGetSkillsQuery();

    const questions = data?.items ?? [];
    const totalPages = Math.max(1, Math.ceil((data?.total ?? 0) / PAGE_SIZE));


    useEffect(() => {
        const pageFromUrl = Number(searchParams.get("page"));
        if (pageFromUrl > 1) {
            dispatch(setPage(pageFromUrl));
        }

    }, []);


    useEffect(() => {
        const params = new URLSearchParams(searchParams);
        if (currentPage > 1) {
            params.set("page", String(currentPage));
        } else {
            params.delete("page");
        }
        setSearchParams(params, { replace: true });
    }, [currentPage]);

    const goToPage = (nextPage: number) => {
        const clamped = Math.min(Math.max(1, nextPage), totalPages);
        dispatch(setPage(clamped));
    };

    return {
        questions,
        totalPages,
        specializations,
        skills,
        currentPage,
        goToPage,
        loading: isFetching,
        error,
    };
}


