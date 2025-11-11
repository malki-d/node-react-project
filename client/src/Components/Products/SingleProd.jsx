import { useNavigate, useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import Axios from "axios"
import { Image } from "primereact/image"
import { Button } from "primereact/button"
import { InputNumber } from 'primereact/inputnumber';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { setFlag ,scrollToTop} from
    "../App/AuthReducer"
import { useDispatch } from "react-redux"
import { Toast } from 'primereact/toast';
import { useRef } from "react";



const SingleProd = () => {
    const navigate=useNavigate()
    const token = localStorage.getItem("token")
    const dispatch = useDispatch()
    const toast = useRef(null);

    const { id } = useParams()
    console.log(id)
    const [prod, setProd] = useState({})
    const fetchData = async () => {
        try {
            const { data } = await Axios.get(`http://localhost:1234/api/products/id/${id}`)
            setProd(data)
        }
        catch (error) {
            navigate('/allproducts')
        }
    }
    useEffect(() => {
        dispatch(scrollToTop(0))
        fetchData()
    }, [])
    const showError = () => {
        toast.current.show({ severity: 'error', summary: 'Error', detail: "משתמש לא מחובר", life: 3000 });
    }
    const x = `/${prod.imageUrl}`
    const [value2, setValue2] = useState(1);
    const addToCart = async () => {
        try {
            await Axios.post('http://localhost:1234/api/bag', { "prodId": id, "amount": value2 }, {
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
    return (
        <div className="flex flex-wrap flex-row-reverse lg:w-10 md:w-12 justify-content-center gap-8 p-2 align-content-center">
            <Image src={x} alt="Image" preview width="400" />
            <div className="sm:w-9 lg:w-7 flex flex-column gap-2 justify-content-center pb-5 align-items-end	" >
                <h1>{prod.name}</h1>
                <h3>{prod.price} ₪</h3>
                <div>
                    <InputNumber inputStyle={{ width: '60px', textAlign: 'center' }} inputId="horizontal-buttons" value={value2} onValueChange={(e) => setValue2(e.value)} showButtons buttonLayout="horizontal" step={1}
                        decrementButtonClassName="p-button" incrementButtonClassName="p-button" incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus"
                        min={1}
                    />
                </div>
                <Button onClick={addToCart} outlined badge={value2} type="button" style={{ width: '400px' }} label="Add to cart" icon="pi pi-shopping-cart " badgeClassName="p-badge-danger" />
                <Accordion style={{ width: '400px', height: '30px' ,marginBottom:'100px'}}>

                    <AccordionTab style={{ width: '400px' }} header="Desc">
                        <p className="m-0">
                            {prod.desc}
                        </p>
                    </AccordionTab>
                </Accordion>
                <Toast ref={toast} />

            </div>
        </div>
    )





}
export default SingleProd
