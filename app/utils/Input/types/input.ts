export interface InputProps {
    modelValue: string
    label: string
    errorText?: string
    type?: string
    id?: string
    required?: boolean
    disabled?: boolean
    readonly?: boolean
    autocomplete?: string
    minLength?: number
    maxLength?: number
    mode?: string
}