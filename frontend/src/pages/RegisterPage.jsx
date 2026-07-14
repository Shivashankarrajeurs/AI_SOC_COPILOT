import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
function RegisterPage() {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

    const navigate = useNavigate();

   const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await api.post("/account/register", {

            name,

            email,

            password

        });

        alert(response.data.message);

        navigate("/login");

    } catch (error) {

        alert(error.response.data.message);

    }

};

    return (

        <div className="container mt-5">

            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label>Name</label>

                    <input
    className="form-control"
    value={name}
    onChange={(e)=>setName(e.target.value)}
          />

                </div>

                <div className="mb-3">

                    <label>Email</label>

                    <input
    type="email"
    className="form-control"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
/>
                </div>

                <div className="mb-3">

                    <label>Password</label>

                    <input
    type="password"
    className="form-control"
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
/>

                </div>

                <button
                    className="btn btn-success"
                >
                    Register
                </button>

            </form>

        </div>

    );

}

export default RegisterPage;