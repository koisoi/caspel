import { Button, Form, type FormInstance } from "antd";
import { useEffect, useState, type ReactNode } from "react";

type SubmitButtonProps = {
    form: FormInstance;
    children?: ReactNode;
};

export const SubmitButton = ({ form, children }: SubmitButtonProps) => {
    const [submittable, setSubmittable] = useState<boolean>(false);

    const values = Form.useWatch([], form);

    useEffect(() => {
        form.validateFields({ validateOnly: true })
            .then(() => setSubmittable(true))
            .catch(() => setSubmittable(false));
    }, [form, values]);

    return (
        <Button type="primary" htmlType="submit" disabled={!submittable}>
            {children}
        </Button>
    );
};
