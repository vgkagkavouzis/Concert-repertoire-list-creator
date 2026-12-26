import type { ComponentProps, SubmitEvent } from "react";

export type FormProps = {
    onSave: (value: unknown) => void;
} & ComponentProps<'form'>

export function Form (props: FormProps) {
    const {children, onSave, ...rest} = props;
    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const formattedData = Object.fromEntries(formData)
        onSave(formattedData)
    }

    return (
        <form onSubmit={handleSubmit} {...rest}>
            {children}
        </form>
    )
}