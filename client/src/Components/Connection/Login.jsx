import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import React, { useState, useRef } from "react";
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { useNavigate } from "react-router-dom";
import { Toast } from 'primereact/toast';
import Axios from "axios"
import { setCount,setRole} from
    "../App/AuthReducer"
import { useSelector, useDispatch } from "react-redux"
import { jwtDecode } from "jwt-decode";

const Login = () => {
    const dispatch = useDispatch()
    const { role } = useSelector((state) => state.auth)
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()
    const toast = useRef(null);
    const setAmount = async (token) => {
        const { data } = await Axios.get(`http://localhost:1234/api/bag`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        }
        )
        dispatch(setCount(data.length))
        const{_id,roles}=jwtDecode(token)
        if(roles=="Admin")
            dispatch(setRole("Admin"))
        else dispatch(setRole("User"))
        console.log(role);

    }
    const showError = (d) => {
        toast.current.show({ severity: 'error', summary: 'Error', detail: d, life: 3000 });
    }
    const show = (name) => {
        toast.current.show({ severity: 'success', summary:  ` ${name}`, detail: `ברוך בואך!` });
    };
    const fetchData = async () => {
        try {
            const { data } = await Axios.post('http://localhost:1234/api/auth/login', { username, password })
            dispatch(setCount())
            show(username)            
            localStorage.setItem("token",  data.accessToken)
            setAmount(data.accessToken)
            setTimeout(() => {
                navigate("/")
            }, 300);

        }
        catch (error) {
            if (error.response) {
                if (error.response.status == 401)
                    showError("שם משתמש או סיסמה שגויים")
            }
        }
    }
    const load = (e) => {
        e.preventDefault()

        fetchData()
    };


    return (
        <form onSubmit={load} style={{ marginBottom: "100px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "12px" }}>
            <h1 style={{ color: "black", marginBottom: "0" }}>הרשמה</h1>
            <p style={{ color: "black" }}>נא למלא את הפרטים שלהלן</p>
            <FloatLabel>
                <InputText style={{width:'275px'}} required='true'  id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <label htmlFor="username">Username</label>
            </FloatLabel>



            <FloatLabel  >

                <Password feedback={false} required='true' value={password} onChange={(e) => setPassword(e.target.value)} toggleMask />
                <label  htmlFor="password">password</label>
            </FloatLabel>

            <Toast ref={toast} />

            <Button type="submit" loading={loading} label="Login" icon="pi pi-check" onClick={load} style={{ margin: "15px" }} />
            <p onClick={()=>{navigate("/register")}}>אין יש לך חשבון? הרשמה</p>

        </form>
    )
}
export default Login