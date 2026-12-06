import type { TimerSettingsFormProps } from "./TimerSettingsFormTypes";
import { useForm } from "react-hook-form";

export const TimerSettingsForm = (props: TimerSettingsFormProps) => {
    const form = useForm({ defaultValues: props.settings });

    return (
        <form>
            <button type="button" onClick={props.onCancel}>Отмена</button>
            <input type="number" {("focus")form.register,valueAsNumber: true } /> Фокус
        </form>  
    )
};