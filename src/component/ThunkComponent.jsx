import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../store/slices/thunkSlice";

function ThunkComponent() {
    const dispatch = useDispatch();
    const {users, loading, error} = useSelector((state) => state.users)
    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    
    return(
        <div>
            <h1>thunkSlice User List:</h1>
            <ul>
                {
                    users.map((user) =>(
                        <li key={user.id}>
                            {user.name} - {user.email}
                        </li>
                    ))
                }
            </ul>

        </div>
       
    )
}
export default ThunkComponent;