import type { TimerSettingsFormProps } from "./TimerSettingsFormTypes";

export const TimerSettingsForm = (props: TimerSettingsFormProps) => {
    return (
        <form>
            <button type="button" onClick={props.onCancel}>Отмена</button>
        </form>  
    )
};