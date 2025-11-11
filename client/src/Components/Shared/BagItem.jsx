import Axios from "axios"
import { useEffect, useState } from "react"
import { Image } from 'primereact/image';
import { InputNumber } from 'primereact/inputnumber';
import { Button } from "primereact/button"
import { Toast } from 'primereact/toast';
import React, { useRef } from 'react';

const BagItem = (props) => {
    const [prod, setProd] = useState({})
    const [amount, setAmount] = useState(props.item.amount)
        const toast = useRef(null);

const show = () => {
        toast.current.show({ severity: 'success', summary: 'בוצע בהצלחה', detail: 'עדכון סל קניות' });
    };
    const fetchData = async () => {
        const { data } = await Axios.get(`http://localhost:1234/api/products/id/${props.item.prodId}`)
        console.log(data)
        setProd(data)
        console.log(prod)
        setPrc(Number(data.price) * Number(amount))
    }
    useEffect(() => {
        fetchData()
    }, [])
    const [value2, setValue2] = useState(props.item.amount);

    const toupdate = async () => {
        if (value2 != amount) {
            const { data } = await Axios.post('http://localhost:1234/api/bag', { "prodId": prod._id, "amount": value2 - amount }, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`,
                }
            })
            console.log(data)
            setPrc(Number(prod.price) * Number(data.amount))
            setAmount(data.amount)
            show()
        }


    }
    const toDelete = () => {
        props.onDelete(props.item._id)
    }
    const img = `/${prod.imageUrl}`
    const [prc, setPrc] = useState(0)

    return (
        <div >
            <Toast ref={toast} />

            <div className="flex flex-wrap p-2 align-items-center gap-3">
                <img className="w-4rem shadow-2 flex-shrink-0 border-round" src={`/${prod.imageUrl}`} alt="prod.name" />
                <div className="flex-1 flex flex-column gap-1">
                    <span className="font-bold">{prod.name}</span>
                    <div className="flex align-items-center gap-2">
                        <i className="pi pi-tag text-sm"></i>
                        <span>{prod.category}</span>
                    </div>
                </div>
                <span className="font-bold text-900 ml-5">{prc} ₪</span>
                <div className="flex gap-2 align-content-center justify-content-center ">
                    <InputNumber 
                        inputStyle={{ width: '50px', height: '50px', textAlign: 'center', fontSize: '16px' }}
title="כמות"
                        className="p-inputnumber-sm"
                        value={value2} onValueChange={(e) => setValue2(e.value)}
                        min={1}
                        defaultValue={1}
                        maxFractionDigits={0}

                    />
                                    <Button rounded aria-label="Filter"  title="עדכון כמות" onClick={toupdate} icon="pi pi-refresh" />
                                    <Button rounded aria-label="Filter"  title=" מחיקה" onClick={toDelete} icon="pi pi-trash" severity="danger" />
                    </div>

            </div>
        </div>

    )
}
export default BagItem