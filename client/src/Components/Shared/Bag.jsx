import Axios from "axios"
import { useEffect, useState } from "react"
import BagItem from "./BagItem"
import { Button } from 'primereact/button';
import { setCount} from
    "../App/AuthReducer"
import { useDispatch } from "react-redux"

const Bag = () => {
    const dispatch = useDispatch()
    const [products, setProducts] = useState([])
    const token = localStorage.getItem("token")
    const fetchData = async () => {
        const { data } = await Axios.get(`http://localhost:1234/api/bag`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        }
        )
        setProducts(data)
        dispatch(setCount(data.length))
    }
    
    useEffect(() => {
        fetchData()
    }, [])
    useEffect(() => {
    }, [products])

    const handleDelete = async (id) => {
        console.log(id);
        console.log(products);


        try {
            await Axios.delete(`http://localhost:1234/api/bag/${id}`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
           fetchData()

        } catch (err) {
            console.error("שגיאה במחיקה:", err);
        }
    }
    return (
        <>
            {Array.isArray(products) ?
                products.map(prod => {
                    return <BagItem key={prod._id} item={prod} onDelete={handleDelete} />
                }) : <>empty</>}
            <br></br>
            <Button style={{ width: '95%' }} label="לתשלום" />

        </>
    )
}
export default Bag