import { FormErrors, FormFields, LoginErrors, } from "../types/form.type";

export function validate(fields: Partial<FormFields>): FormErrors {
    const errors: FormErrors = {}

    if (!fields.name?.trim()) errors.name = 'Nome é obrigatório'

    if (!fields.email?.trim()) {
        errors.email = 'Email é obrigatório'
    } else if (!/\S+@\S+\.\S+/.test(fields.email)) {
        errors.email = 'Email inválido'
    }

    if (!fields.password) {
        errors.password = 'Palavra-Passe é obrigatório'
    } else if (fields.password.length < 8) {
        errors.password = 'Mínimo de 8 caracteres'
    }

    if (!fields.passwordConfirm) {
        errors.passwordConfirm = 'Confirme a palavra-passe'
    } else if (fields.passwordConfirm != fields.password) {
        errors.passwordConfirm = 'As palavras-passe não coincidem'
    }

    return errors
}

export function validateLogin(fields: {email: string; password: string}): LoginErrors {
    const errors: LoginErrors = {}

    if (!fields.email?.trim()) {
        errors.email = 'Email é obrigatório'
    } else if (!/\S+@\S+\.\S+/.test(fields.email)) {
        errors.email = 'Email inválido'
    }

    if (!fields.password) {
        errors.password = 'Palavra-Passe é obrigatório'
    } else if (fields.password.length < 8) {
        errors.password = 'Mínimo de 8 caracteres'
    }

    return errors
}