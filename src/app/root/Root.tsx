import { AppRouter } from "app/routing";
import { StrictMode } from "react";

export const Root = () => {
    return (
        <StrictMode>
            <AppRouter />
        </StrictMode>
    );
};
