import { useEffect, useState } from "react";
import type { User } from "../lib/types";
import axios from "axios";

const backend_url = import.meta.env.VITE_BACKEND_URL || "http://todo-backend.com";

const UserPage = () => {
    const [ users, setUsers ] = useState<User[]>([]);
    
    const getUsers = async() => {
        console.log('backend url => ', backend_url);
        
        const res = await axios.get(`${backend_url}/users`);
        if(res.data) {
            const users_array: User[] = res.data.users as User[];
            setUsers(users_array);
            console.log(users_array);
            
        }
    }

    useEffect(() => {
        getUsers();
    }, [])
    

    return (
        <div>
            {users.map(user => (
                <div>
                    <div>Name: {user.name}</div>
                    <div>Email: {user.email}</div>
                </div>
            ))}
            <div>
                <button onClick={getUsers} >Refresh</button>
            </div>
        </div>
    )
}

export { UserPage };