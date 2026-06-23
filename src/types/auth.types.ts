import { RefObject } from "react";
import { ScrollView, TextInput } from "react-native";
import { FormErrors, FormFields, LoginErrors } from "./form.type";

export type AcceptInviteProps = {
    loading: boolean;
    processing: boolean;
    result: 'success' | 'error' | null;
}

export type Role = "pai" | "mae" | "filho" | "filha" | "outro" | null | undefined;

export type CompleteProfileProps = {
    image: string;
    name: string;
    email: string;
    role: Role;
    customRole: string;
    loading: boolean;
    onSave: () => void;
    setRole: (value: Role) => void;
    setCustomRole: (value: string) => void;
    onPickImage: () => void;
    setName: (value: string) => void;
}

export type LoginProps = {
    emailRef: RefObject<TextInput | null>;
    passwordRef: RefObject<TextInput | null>;
    email: string;
    password: string;
    errors: LoginErrors;
    loading: boolean;
    pendingInvite?: string;
    loadingGoogle: boolean;
    onGoogleLogin: () => Promise<void>;
    onChange: (field: keyof LoginErrors) => (value: string) => void;
    onLogin: () => Promise<void>;
}

export type RegisterProps = {
    scrollRef: RefObject<ScrollView | null>;
    selectedAvatar: number | null;
    customAvatar: string | null;
    emailRef: RefObject<TextInput | null>;
    passwordRef: RefObject<TextInput | null>;
    passwordConfirmRef: RefObject<TextInput | null>;
    fields: FormFields;
    errors: FormErrors;
    loading: boolean;
    role: Role;
    customRole: string;
    setCustomRole: (value: string) => void;
    onRegister: () => Promise<void>;
    onChange: (field: keyof FormFields) => (text: string) => void;
    onSelectPresetAvatar: (index: number) => void;
    onPickImage: () => Promise<void>
    setRole: (value: Role) => void;

}

export type ForgotPasswordProps = {
    loading: boolean
    onSend: () => void
    email: string
    setEmail: (v: string) => void
}