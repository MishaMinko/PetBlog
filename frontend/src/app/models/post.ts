export interface Post {
    id: number;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string | null;
}

export interface PostInput {
    title: string;
    content: string;
}
