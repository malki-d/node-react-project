import { Image } from "primereact/image"
import { Button } from "primereact/button"
import { useNavigate } from "react-router-dom"
import { Card } from 'primereact/card';
import Axios from "axios";
import { setFlag } from
    "../App/AuthReducer"
import { useSelector, useDispatch } from "react-redux"
import { Toast } from 'primereact/toast';
import { useRef } from "react";


const ProductItem = (props) => {
    const toast = useRef(null);

    const dispatch = useDispatch()
    const token = localStorage.getItem("token")
    const showError = () => {
        toast.current.show({ severity: 'error', summary: 'Error', detail: "משתמש לא מחובר", life: 3000 });
    }
    const addToCart = async () => {
        try {
            const { data } = await Axios.post('http://localhost:1234/api/bag', { "prodId": props.item._id, "amount": 1 }, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                }
            })
            dispatch(setFlag(true))
        }
        catch (error) {
            showError()
        }
    }
    const navigate = useNavigate()
    return (
        <Card style={{ boxShadow: 'gray', display: "flex", justifyContent: 'center', alignItems: 'center', width: '300px', height: '400px' }}>
            <Image width='200' onClick={() => { navigate(`/products/${props.item._id}`) }} src={props.item.imageUrl} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h5 >{props.item.name}</h5>
                <p> ₪ {props.item.price} </p>
            </div>
            <Button onClick={addToCart} type="button" style={{ width: '250px' }} label="Add to cart" icon="pi pi-shopping-cart " outlined badgeClassName="p-badge-danger" />
            <Toast ref={toast} />

        </Card>

    )

}
export default ProductItem