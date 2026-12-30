export interface CreatedBy {
    id: string;
    username: string;
}

export interface Specialization {
    id: number;
    ownerId: string;
    archivedAt: string | null;
    skillIds: number[];
    title: string;
    slug: string;
    description: string;
    imageSrc: string | null;
    createdAt: string;
    updatedAt: string;
    createdBy: CreatedBy;
}

export interface SpecializationsResponse {
    total: number;
    page: number;
    limit: number;
    data: Specialization[];
}
