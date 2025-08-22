import {
    Button,
    DatePicker,
    Form,
    Input,
    InputNumber,
    message,
    type FormProps,
} from "antd";
import type { User } from "../model/types";
import classes from "./userForm.module.scss";
import dayjs from "dayjs";
import { useEffect } from "react";
import { dateFormat } from "shared/const";

type UserFormProps = {
    onFinish?: FormProps<User>["onFinish"];
    initialValues?: FormProps<User>["initialValues"];
};

export const UserForm = ({ onFinish, initialValues }: UserFormProps) => {
    const [form] = Form.useForm<User>();
    const [messageApi, contextHolder] = message.useMessage();

    const onFinishFailed: FormProps<User>["onFinishFailed"] = () => {
        messageApi.error(`Форма заполнена неверно`);
    };

    useEffect(() => {
        return () => {
            form.resetFields();
        };
    });

    return (
        <>
            {contextHolder}
            <Form
                form={form}
                labelCol={{ span: 8 }}
                wrapperCol={{ span: 16 }}
                labelAlign="left"
                initialValues={initialValues}
                onFinish={onFinish}
                onFinishFailed={onFinishFailed}
                autoComplete="off"
                validateTrigger="onBlur"
                className={classes["form"]}
            >
                <Form.Item<User> name="id" hidden>
                    <Input type="hidden" />
                </Form.Item>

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
                    name="registrationDate"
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

                <Form.Item noStyle>
                    <Button type="primary" htmlType="submit">
                        Отправить
                    </Button>
                </Form.Item>
            </Form>
        </>
    );
};
