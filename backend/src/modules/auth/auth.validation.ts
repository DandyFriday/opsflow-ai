import { LoginInput, RegisterInput } from "./auth.types";

export const validateRegisterInput = (
    input: RegisterInput
): string | null => {
    if (!input.name || input.name.trim().length < 2) {
        return "Name must be at least 2 characters long";
    }

    if (!input.email || !input.email.includes("@")) {
        return "Please provide a valid email address";
    }

    if (!input.password || input.password.length < 6) {
        return "Password must be at least 6 characters long";
    }

    return null;
};

export const validateLoginInput = (
    input: LoginInput
): string | null => {
    if (!input.email || !input.email.includes("@")) {
        return "Please provide a valid email address";
    }

    if (!input.password) {
        return "Password is required";
    }

    return null;
};