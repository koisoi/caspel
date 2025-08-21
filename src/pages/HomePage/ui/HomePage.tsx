import { Flex } from "antd";
import { UserList } from "widgets/UserList";
import classes from "./homePage.module.scss";

export const HomePage = () => {
    return (
        <>
            <Flex
                className={classes["container"]}
                justify="center"
                align="center"
            >
                <UserList />
            </Flex>
        </>
    );
};
