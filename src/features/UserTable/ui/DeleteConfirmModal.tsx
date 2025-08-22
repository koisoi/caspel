import { DeleteFilled } from "@ant-design/icons";
import { Button, message, Modal } from "antd";
import { useState } from "react";

type DeleteConfirmModalProps = {
    onConfirm: () => void;
};

export const DeleteConfirmModal = ({ onConfirm }: DeleteConfirmModalProps) => {
    const [open, setOpen] = useState(false);
    const [messageApi, contextHolder] = message.useMessage();

    const showModal = () => {
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
    };

    const handleOK = () => {
        onConfirm();
        messageApi.success("Пользователь успешно удален!");
        setOpen(false);
    };

    return (
        <>
            {contextHolder}
            <Button icon={<DeleteFilled />} onClick={showModal} />
            <Modal
                title="Подтверждение"
                open={open}
                onCancel={handleCancel}
                onOk={handleOK}
            >
                Вы уверены, что хотите удалить пользователя?
            </Modal>
        </>
    );
};
