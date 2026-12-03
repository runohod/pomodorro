import type { TimerSettings } from "@/widgets/timer/model/settings";

export type TimerSettingsFormProps = {
    settings: TimerSettings;
    onSave: (settings: TimerSettings) => void;
    onCancel: () => void;
}