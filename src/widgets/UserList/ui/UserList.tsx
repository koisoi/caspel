import { Flex } from "antd";
import dayjs from "dayjs";
import { isUser, type User } from "entities/user";
import { UserTable } from "features/UserTable";
import { useContext, useState } from "react";
import { MessageContext } from "shared/store";

export const UserList = () => {
    const message = useContext(MessageContext);

    if (!message) {
        throw new Error("Message Context not found");
    }

    const [users, setUsers] = useState<User[]>([
        { id: 0, name: "aaa", age: 20, registrationDate: dayjs() },
        { id: 1, name: "bbb", age: 21, registrationDate: dayjs() },
        { id: 2, name: "ccc", age: 22, registrationDate: dayjs() },
    ]);

    const addUser = (user: Partial<User>) => {
        const newUser = { ...user, id: users.length };
        if (!isUser(newUser)) {
            message.messageApi.error(
                "Ошибка: добавленный пользователь не имеет типа User"
            );
            return;
        }
        setUsers([...users, newUser]);
    };

    const editUser = (user: User) => {
        const index = users.findIndex((el) => el.id === user.id);
        if (index === -1) {
            message.messageApi.error("Ошибка: пользователь не найден");
            return;
        }
        const newUsers = [...users];
        newUsers[index] = user;
        setUsers(newUsers);
    };

    const deleteUser = (user: User) => {
        const index = users.findIndex((el) => el.id === user.id);
        if (index === -1) {
            message.messageApi.error("Ошибка: пользователь не найден");
            return;
        }
        const newUsers = [...users];
        newUsers.splice(index, 1);
        setUsers(newUsers);
    };

    return (
        <Flex>
            <UserTable
                data={users}
                addUser={addUser}
                editUser={editUser}
                deleteUser={deleteUser}
            />
        </Flex>
    );
};
