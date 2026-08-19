// import { User, IUser } from "./auth.model";

// export const findUserByEmail = async (
//     email: string
// ): Promise<IUser | null> => {
//     return User.findOne({ email }).exec();
// };

// export const createUser = async (
//     userData: Partial<IUser>
// ): Promise<IUser> => {
//     const user = await User.create(userData);

//     return user;
// };

// export const findUserById = async (
//     userId: string
// ): Promise<IUser | null> => {
//     return User.findById(userId).exec();
// };



import { User, IUser } from "./auth.model";

export const findUserByEmail = async (
    email: string
): Promise<IUser | null> => {
    return User.findOne({ email }).exec();
};

export const createUser = async (
    userData: Partial<IUser>
): Promise<IUser> => {
    const user = await User.create(userData);

    return user;
};

export const findUserById = async (
    userId: string
): Promise<IUser | null> => {
    return User.findById(userId).exec();
};