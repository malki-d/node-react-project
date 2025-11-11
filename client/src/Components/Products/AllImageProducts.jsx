import { Image } from "primereact/image"
import { useNavigate } from "react-router-dom"
import { Card } from "primereact/card"

const ProductItem = (props) => {
    const navigate = useNavigate()

    return (
            <Card style={{display: "flex", flexDirection: 'column', justifyContent: 'center', alignItems: 'center',flexWrap:'wrap',gap:'10px' }}>
                <Image style={{ width: '150px', height: 'auto', objectFit: 'cover' }} onClick={() => { navigate(`/products/${props.item._id}`) }} src={props.item.imageUrl} width="200" />
            </Card>
    )

}
export default ProductItem