import { createContext } from "react";
import { UserContextData, } from "../types/user.type";

const DatabaseContext = createContext(null)
const UserContext = createContext<UserContextData>({} as UserContextData)

export {DatabaseContext, UserContext}