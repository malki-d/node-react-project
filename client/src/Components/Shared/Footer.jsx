import { Image } from "primereact/image"
const Footer = () => {
    return (
        <div className="flex justify-content-between p-6 w-12" style={{  height: '350px', backgroundColor: 'black'}}>
            <Image src='/white.webp'></Image>
            <div style={{ color: 'white' }}><h4>תנאי שימוש</h4>
                <p>תקנון האתר</p>
                <p> החזרות וביטוים</p>
                <p> מדיניות פרטיות</p>
            </div>
            <div style={{ color: 'white' }}><h4> מידע נוסף</h4>
                <p>  יצירת קשר</p>
                <p>  הצהרות נגישות</p>
            </div>
        </div>
    )
}
export default Footer