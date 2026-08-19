// import bcrypt from "bcrypt";
// import {
//     findUserByEmail,
//     createUser,
// } from "./auth.repository";

// interface RegisterUserData {
//     name: string;
//     email: string;
//     password: string;
// }

// export const registerUser = async (
//     userData: RegisterUserData
// ) => {
//     const { name, email, password } = userData;

//     // Check if the email is already registered
//     const existingUser = await findUserByEmail(email);

//     if (existingUser) {
//         throw new Error("User with this email already exists");
//     }

//     // Hash the password before saving it
//     const hashedPassword = await bcrypt.hash(password, 12);

//     // Create the user
//     const user = await createUser({
//         name,
//         email,
//         password: hashedPassword,
//     });

//     // Never return the password to the caller
//     const userResponse = {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//     };

//     return userResponse;
// };

// export const loginUser = async (
//     email: string,
//     password: string
// ) => {
//     // Find the user by email
//     const user = await findUserByEmail(email);

//     if (!user) {
//         throw new Error("Invalid email or password");
//     }

//     // Compare the supplied password with the stored hashed password
//     const isPasswordValid = await bcrypt.compare(
//         password,
//         user.password
//     );

//     if (!isPasswordValid) {
//         throw new Error("Invalid email or password");
//     }

//     // Never return the password to the caller
//     return {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//     };
// };



import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
    findUserByEmail,
    createUser,
} from "./auth.repository";
import { env } from "../../config";

interface RegisterUserData {
    name: string;
    email: string;
    password: string;
}

export const registerUser = async (
    userData: RegisterUserData
) => {
    const { name, email, password } = userData;

    // Check if the email is already registered
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        throw new Error("User with this email already exists");
    }

    // Hash the password before saving it
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create the user
    const user = await createUser({
        name,
        email,
        password: hashedPassword,
    });

    // Never return the password to the caller
    return {
        id: user._id,
        name: user.name,
        email: user.email,
    };
};

export const loginUser = async (
    email: string,
    password: string
) => {
    // Find the user by email
    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    // Compare the supplied password with the stored hashed password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    // Generate JWT token
   const token = jwt.sign(
    {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
    },
    env.JWT_SECRET,
    {
        expiresIn: "7d",
    }
);

    // Never return the password
    return {
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
        token,
    };
};