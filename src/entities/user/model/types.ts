import type { Dayjs } from "dayjs";

export type User = {
    id: number;
    name: string;
    age: number;
    registrationDate: Dayjs;
};

export const isUser = (data: Partial<User>): data is User => {
    return (
        data.age !== undefined &&
        data.name !== undefined &&
        data.id !== undefined &&
        data.registrationDate !== undefined
    );
};
