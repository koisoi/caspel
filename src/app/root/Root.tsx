import { message } from "antd";
import { AppRouter } from "app/routing";
import { StrictMode } from "react";
import { MessageContext } from "shared/store";

export const Root = () => {
    const [messageApi, contextHolder] = message.useMessage();

    return (
        <StrictMode>
            <MessageContext.Provider value={{ messageApi, contextHolder }}>
                {contextHolder}
                <AppRouter />
            </MessageContext.Provider>
        </StrictMode>
    );
};
