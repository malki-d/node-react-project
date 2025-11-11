import Axios from "axios"
import { useEffect, useState } from "react"
import ProductItem from "./ProductItem"
import AllImageProducts from "./AllImageProducts"
import { DataView, } from 'primereact/dataview';
import { SelectButton } from 'primereact/selectbutton';
import { Divider } from 'primereact/divider';
import { scrollToTop } from
    "../App/AuthReducer"
import { useDispatch } from "react-redux"

const AllProducts = (props) => {
    const [products, setProducts] = useState([])
       const dispatch = useDispatch()
 
    const fetchData = async () => {
        if (props.category) {
            const { data } = await Axios.get(`http://localhost:1234/api/products/${props.category}`)
            setProducts(data)
        }
        else {
            const { data } = await Axios.get(`http://localhost:1234/api/products`)
            setProducts(data)
        }
    }

    useEffect(() => {
        fetchData()
        // dispatch(scrollToTop())
    },)
    const justifyTemplate = (option) => {
        return <i className={option.icon}></i>;
    }
    const [flag, setFlag] = useState(true)
    const options = [{ icon: 'pi pi-th-large', value: 'list' }, { icon: 'pi pi-align-justify', value: 'grid' }];
    const [value, setValue] = useState("list");
    const listTemplate = (products) => {
        if (!products || products.length === 0) return null;
        let list = products.map((item) => {
            return <div >{value === "list" ? <ProductItem item={item} /> : <AllImageProducts item={item} />}</div>
        });
        return <div style={{ display: 'flex', width: '100%', flexWrap: 'wrap',paddingBottom:"50px",paddingTop:"50px", paddingLeft: '140px', paddingRight: '100px', gap: '20px', backgroundColor: 'white', justifyContent: 'start' }}>{list}</div>;
    };
    return (
        <>

            <div
                style={{
                    backgroundImage: `url(${props.url})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    width: '100%',
                    height: '400px',
                    position: 'relative'
                }}>
                <div style={{ width: '100%', height: '400px', background: 'linear-gradient(to top,rgba(0,0,0,0),rgba(0,0,0,0.8))', position: 'absolute', zIndex: '100' }}> </div>
                <div style={{ display: 'grid', placeContent: 'center', textAlign: 'center', width: '100%', height: '100%', color: 'white', position: 'absolute', zIndex: '200', }}>
                    <p style={{ fontSize: '40px' }}>{props.text} </p>
                </div>
            </div>

            <div className="flex justify-content-end mt-3 ">
                <p className="flex-grow-1 text-center pt-1">מוצרים {products.length} </p>
                <Divider layout="vertical" />
                <SelectButton className="flex align-items-center justify-content-center mr-3" value={value} onChange={(e) => setValue(e.value)} options={options} itemTemplate={justifyTemplate} optionLabel="value" />
            </div>
            <Divider />

            {value === "list" ? <div key="value-list" className="card" style={{ backgroundColor: 'white' }}>
                <DataView value={products} onClick={()=>dispatch(scrollToTop(500))} listTemplate={listTemplate} paginator rows={12} />
            </div> :
                <div key="value-grid" className="card" style={{ backgroundColor: 'white' }}>
                    <DataView value={products} onClick={()=>dispatch(scrollToTop(500))}listTemplate={listTemplate} paginator rows={18} />
                </div>}
        </>
    )
}
export default AllProducts



