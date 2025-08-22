import { DeleteFilled } from "@ant-design/icons";
import { Button, Modal } from "antd";
import { useContext, useState } from "react";
import { MessageContext } from "shared/store";

type DeleteConfirmModalProps = {
    onConfirm: () => void;
};

export const DeleteConfirmModal = ({ onConfirm }: DeleteConfirmModalProps) => {
    const [open, setOpen] = useState(false);
    const message = useContext(MessageContext);

    if (!message) {
        throw new Error("Message Context не найден");
    }

    const showModal = () => {
        setOpen(true);
    };

    const handleCancel = () => {
        setOpen(false);
    };

    const handleOK = () => {
        onConfirm();
        message.messageApi.success("Пользователь успешно удален!");
        setOpen(false);
    };

    return (
        <>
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
