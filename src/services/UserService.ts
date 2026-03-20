type User = {
    id: string;
    name: string;
    email: string;
};

const users: User[] = [];

export const createUser = async ({ name, email, password }: { name: string; email: string; password: string }): Promise<User> => {

    const newUser: User = {
        id: crypto.randomUUID(),
        name,
        email,
    };

    users.push(newUser);
    return newUser;
};

export const getUsers = async (): Promise<User[]> => {
    return users;
};