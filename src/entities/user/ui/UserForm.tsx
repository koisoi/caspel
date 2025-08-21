import {
    DatePicker,
    Form,
    Input,
    InputNumber,
    message,
    type FormProps,
} from "antd";
import type { User } from "../model/types";
import classes from "./userForm.module.scss";
import { SubmitButton } from "shared/ui/SubmitButton";
import dayjs from "dayjs";

type UserFormProps = {
    onFinish?: FormProps<User>["onFinish"];
    initialValues?: FormProps<User>["initialValues"];
};

export const UserForm = ({ onFinish, initialValues }: UserFormProps) => {
    const [form] = Form.useForm();
    const [messageApi, contextHolder] = message.useMessage();

    const dateFormat: string = "DD.MM.YYYY";

    const onFinishFailed: FormProps<User>["onFinishFailed"] = () => {
        messageApi.error(`Форма заполнена неверно`);
    };

    return (
        <>
            {contextHolder}
            <Form
                form={form}
                name="user"
                labelCol={{ span: 12 }}
                wrapperCol={{ span: 16 }}
                labelAlign="left"
                style={{ width: 400 }}
                initialValues={initialValues}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
                validateTrigger="onBlur"
            >
                <Form.Item<User>
                    label="Имя"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: "Обязательное поле",
                        },
                        {
                            min: 3,
                            max: 30,
                            message:
                                "Длина имени должна быть от 3 до 30 символов",
                        },
                    ]}
                >
                    <Input placeholder="Имя" />
                </Form.Item>

                <Form.Item<User>
                    label="Возраст"
                    name="age"
                    rules={[
                        { required: true, message: "Обязательное поле" },
                        {
                            type: "number",
                            min: 14,
                            message:
                                "Минимальный возраст пользователя - 14 лет",
                        },
                    ]}
                >
                    <InputNumber
                        placeholder="Возраст"
                        className={classes["input"]}
                        min={0}
                    />
                </Form.Item>

                <Form.Item<User>
                    name="registerDate"
                    label="Дата регистрации"
                    rules={[
                        {
                            type: "object" as const,
                            required: true,
                            message: "Обязательное поле",
                        },
                    ]}
                >
                    <DatePicker
                        format={dateFormat}
                        maxDate={dayjs(Date.now())}
                        minDate={dayjs("01.01.2000", dateFormat)}
                        placeholder="Дата регистрации"
                        className={classes["input"]}
                    />
                </Form.Item>

                <Form.Item>
                    <SubmitButton form={form}>Добавить</SubmitButton>
                </Form.Item>
            </Form>
        </>
    );
};
