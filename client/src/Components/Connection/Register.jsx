import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import{ useState, useRef } from "react";
import { InputMask } from "primereact/inputmask";
import { Dropdown } from 'primereact/dropdown';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { useNavigate } from "react-router-dom";
import { Toast } from 'primereact/toast';
import Axios from "axios"
const Register = () => {
    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [selectedRole, setSelectedrole] = useState('');
    const [password, setPassword] = useState('');
    const [password2, setPassword2] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()
    const toast = useRef(null);
    const fetchData = async () => {
        try {
            const { data } = await Axios.post('http://localhost:1234/api/auth/register', { username, password, name, email, phone, roles: selectedRole })
            show()
            setTimeout(() => {
                navigate("/login")
            }, 500);
        }
        catch (error) {
            if (error.response) {
                if (error.response.status == 409)
                    showError("משתמש קיים!")
                if (error.response.status == 400)
                    showError("Invalid user received")
            }
        }
    }

    const show = () => {
        toast.current.show({ severity: 'success', summary: 'Success', detail: 'נרשמת בהצלחה' });
    };
    const showError = (d) => {
        toast.current.show({ severity: 'error', summary: 'Error', detail: d, life: 3000 });
    }
    const load = (e) => {
        e.preventDefault()
        setLoading(true);
        if (password !== password2) {
            showError("אימות סיסמה שגוי")
            setTimeout(() => {
                setLoading(false);
            }, 1000);
             return;
        }
        fetchData()
        setTimeout(() => {
            setLoading(false);
        }, 1000);
    };

    const roles = ["User", "Admin"]

    return (
        <form onSubmit={load} className="flex flex-column justify-content-center gap-3 align-items-center mb-10" >
            <h1 style={{ color: "black", marginBottom: "0" }}>הרשמה</h1>
            <p style={{ color: "black" }}>נא למלא את הפרטים שלהלן</p>
            <FloatLabel>
                <InputText style={{width:'310px'}} required id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <label htmlFor="username">Username</label>
            </FloatLabel>
            <FloatLabel>
                <InputText required style={{ width: "310px" }} id="name" value={name} onChange={(e) => setName(e.target.value)} />
                <label htmlFor="name">Name</label>
            </FloatLabel>
            <FloatLabel>
                <InputText required style={{ width: "310px" }} keyfilter="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <label htmlFor="email">Email</label>
            </FloatLabel>
            <FloatLabel>
                <InputMask required style={{ width: "310px" }} id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} mask="9999999999" />
                <label htmlFor="phone">phone</label>
            </FloatLabel>
            <FloatLabel>

                <Dropdown required style={{ width: "310px" }} value={selectedRole} onChange={(e) => setSelectedrole(e.value)} options={roles} optionLabel="name"
                    placeholder="Select a Role"/>
                <label htmlFor="role">role</label>
            </FloatLabel>
            <i className="pi pi-angle-double-down" style={{ fontSize: '1.5rem' }}></i>

            <FloatLabel>

                <Password required value={password} onChange={(e) => setPassword(e.target.value)} toggleMask />
                <label htmlFor="password">password</label>
            </FloatLabel>
            <FloatLabel >
                <Password required feedback={false} value={password2} onChange={(e) => setPassword2(e.target.value)} toggleMask />
                <label htmlFor="password">Password verification
                </label>
            </FloatLabel>
            <Toast ref={toast} />

            <Button type="submit" loading={loading} label="Submit" icon="pi pi-check" onClick={load} style={{ margin: "15px" }} />
            <p onClick={()=>{navigate("/login")}}>כבר יש לך חשבון? כניסה</p>

        </form>
    )
}
export default Register