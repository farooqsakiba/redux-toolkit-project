import { DeleteAllUser } from "./DeleteAllUser";
 import "./UserDetails.css";

const UserDetails = () => {
    return(
        <>
            <div className="content">
                <div className="admin-table">
                    <div className="admin-subtitle">List of Usr Details</div>
                    
                    <button className="btn"> Add New Users</button>
                </div>
                <ul>
                    <li>Hi</li>
                    <li>Hiii</li>
                </ul>
                <hr />
                <DeleteAllUser />
            </div>
        </>
    );
};
export default UserDetails;

