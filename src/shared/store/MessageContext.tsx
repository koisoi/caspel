import type { message } from "antd";
import { createContext } from "react";

export const MessageContext = createContext<null | {
    messageApi: ReturnType<typeof message.useMessage>[0];
    contextHolder: ReturnType<typeof message.useMessage>[1];
}>(null);
