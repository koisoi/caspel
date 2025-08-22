import { Flex, Space, Table, type TableProps } from "antd";
import type { User } from "entities/user";
import { Search } from "./Search";
import { EditModal } from "./EditModal";
import { DeleteConfirmModal } from "./DeleteConfirmModal";
import { Dayjs } from "dayjs";
import { dateFormat } from "shared/const";

type UserTableProps = {
    data: User[];
    addUser: (user: User) => void;
    editUser: (user: User) => void;
    deleteUser: (user: User) => void;
};

export const UserTable = ({
    data,
    addUser,
    editUser,
    deleteUser,
}: UserTableProps) => {
    const columns: TableProps<User>["columns"] = [
        {
            title: "Имя",
            dataIndex: "name",
            key: "name",
            sorter: (a, b) => (a.name > b.name ? 1 : -1),
        },
        {
            title: "Возраст",
            dataIndex: "age",
            key: "age",
            sorter: (a, b) => a.age - b.age,
        },
        {
            title: "Дата регистрации",
            dataIndex: "registrationDate",
            key: "registrationDate",
            render: (value: Dayjs) => value.format(dateFormat),
            sorter: (a, b) =>
                Number(a.registrationDate) - Number(b.registrationDate),
        },
        {
            title: "Действия",
            key: "action",
            render: (_, record) => (
                <Space size="middle">
                    <EditModal
                        mode="edit"
                        submitUser={editUser}
                        user={record}
                    />
                    <DeleteConfirmModal onConfirm={() => deleteUser(record)} />
                </Space>
            ),
        },
    ];

    return (
        <Flex gap={20} vertical>
            <Flex gap={10}>
                <Search />
                <EditModal mode="add" submitUser={addUser} />
            </Flex>
            <Table<User>
                columns={columns}
                dataSource={[...data]}
                rowKey={({ id }) => id}
                bordered
            />
        </Flex>
    );
};
