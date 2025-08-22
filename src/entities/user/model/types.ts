import type { Dayjs } from "dayjs";

export type User = {
    id: number;
    name: string;
    age: number;
    registrationDate: Dayjs;
};

export const isUser = (data: Partial<User>): data is User => {
    return !!data.age && !!data.name && !!data.id && !!data.registrationDate;
};
