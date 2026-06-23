import { LucideIcon } from 'lucide-react-native';
import { RefObject } from "react";
import { TextInput } from "react-native";

export interface FormFields {
    name?: string;
    email: string;
    image: string;
    role: string;
    password: string;
    passwordConfirm?: string;
}

export type FormErrors = Partial<Record<keyof FormFields, string>> 

export type LoginErrors = {
    email?: string;
    password?: string;
} 

export interface FieldInputProps {
    placeholder: string;
    Icon: LucideIcon;
    value: string;
    error?: string;
    inputRef?: RefObject<TextInput>
    secureTextEntry?: boolean;
    autoCapitalize?: TextInput['props']['autoCapitalize']
    KeyboardType?: TextInput['props']['keyboardType']
    returnKeyType?: TextInput['props']['returnKeyType']
    onSubmitEditing?: () => void;
    onFocus?: () => void;
    onChangeText: (text: string) => void;

}