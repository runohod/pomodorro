import type { TimerSettingsFormProps } from "./TimerSettingsFormTypes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsSchema } from "@/widgets/timer/model/settings";
import { Button } from "@/shared/ui/button";

export const TimerSettingsForm = (props: TimerSettingsFormProps) => {
    const form = useForm({ defaultValues: props.settings, resolver: zodResolver(settingsSchema) });

    return (
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(props.onSave)}>
            <label className="flex flex-col gap-2">Фокус:<input type="number" className="h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-panel" {...form.register("focus", { valueAsNumber: true })} /></label>
            <label className="flex flex-col gap-2">Короткий перерыв:<input type="number" className="h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-panel" {...form.register("shortBreak", { valueAsNumber: true })} /></label>
            <label className="flex flex-col gap-2">Длинный перерыв:<input type="number" className="h-10 w-full rounded-lg border border-surface-border bg-surface px-3 text-panel" {...form.register("longBreak", { valueAsNumber: true })} /></label>
            <div className="flex justify-end gap-2">
                <Button className="rounded-full px-5" size="lg" type="button" variant="secondary" onClick={props.onCancel}>
                    Отмена
                </Button>
                <Button className="rounded-full px-5" size="lg" type="submit">
                    Сохранить
                </Button>
            </div>
        </form>  
    )
};