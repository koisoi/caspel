import { EditFilled, PlusOutlined } from "@ant-design/icons";
import { Button, message, Modal } from "antd";
import { UserForm, type User } from "entities/user";
import { useState } from "react";

type EditModalProps = {
    mode: "add" | "edit";
    submitUser: (user: User) => void;
    user?: User;
};

export const EditModal = ({
    mode = "add",
    user,
    submitUser,
}: EditModalProps) => {
    const [open, setOpen] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();

    const showModal = () => {
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
    };

    const onSubmit = (newUser: User) => {
        submitUser(newUser);
        messageApi.success(
            `Пользователь успешно ${mode === "add" ? "добавлен" : "изменен"}!`
        );
        setOpen(false);
    };

    return (
        <>
            {contextHolder}
            <Button
                icon={mode === "add" ? <PlusOutlined /> : <EditFilled />}
                onClick={showModal}
                shape={mode === "add" ? "default" : "circle"}
                type={mode === "add" ? "primary" : "default"}
            />
            <Modal
                title={`${
                    mode === "add" ? "Добавление" : "Изменение"
                } пользователя`}
                open={open}
                onCancel={handleCancel}
                footer={null}
            >
                <UserForm onFinish={onSubmit} initialValues={user} />
            </Modal>
        </>
    );
};
