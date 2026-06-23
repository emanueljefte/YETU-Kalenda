export interface Users {
    id?: number;
    name: string;
    email: string;
    password: string;
    image: string;
    role: string;
    createdAt?: Date;
    lastLogin?: Date
}

export interface UserData {
    id: number;
    name: string;
    email: string;
    image: string;
    role: string;
    createdAt: Date;
}

export interface UserContextData {userData: UserData | null, isAuthenticated: boolean, logout: () => void, updateUserData: (data: UserData) => void}