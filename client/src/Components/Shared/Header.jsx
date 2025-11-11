
import { TabMenu } from 'primereact/tabmenu';
import { Image } from 'primereact/image';
import { Badge } from 'primereact/badge';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from 'primereact/sidebar';
import Bag from './Bag';
import { setFlag, setCount } from "../App/AuthReducer";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from 'react';
import { Menu } from 'primereact/menu';
import 'primereact/resources/themes/lara-light-blue/theme.css'
import Axios from "axios"
import { Button } from 'primereact/button';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';

export default function BasicDemo() {
    const { count, flag } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [menuVisible, setMenuVisible] = useState(false); // ← הוספה חדשה

    const items = [
        { label: 'גברים', command: () => navigate('/Men') },
        { label: 'נשים', command: () => navigate('/Women') },
        { label: 'תינוקות', command: () => navigate('/Babies') },
        { label: 'מוצרים לבית', command: () => navigate('/Home') },
        { label: 'כל המוצרים', command: () => navigate('/allproducts') },
        { label: 'דף הבית', command: () => navigate('/') }
    ];

    const stupid = async () => {
        try {
            const { data } = await Axios.get(`http://localhost:1234/api/bag`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`,
                }
            })
            dispatch(setCount(data.length))
        } catch (error) {
            dispatch(setCount(0))
        }
    }

    useEffect(() => {
        stupid()
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const bag = () => {
        if (!localStorage.getItem("token"))
            confirmDialog({
                group: 'headless',
                message: "?האת אתה מעונין להתחבר",
                header: 'משתמש לא מחובר',
                icon: 'pi pi-exclamation-triangle',
                defaultFocus: 'accept',
            });
        else
            dispatch(setFlag(true));
    };

    const deleteToken = () => {
        localStorage.removeItem('token');
        dispatch(setCount(0));
    };

    return (
        <div className="card card1" style={{ position: 'relative' }}>
            <Image onClick={() => navigate("/")} src="/4.webp" width='150px' />

            {isMobile && (
                <i
                    className="pi pi-bars"
                    style={{ fontSize: '1.5rem', color: 'white', position: 'absolute', right: 10, top: 50, cursor: 'pointer' }}
                    onClick={() => setMenuVisible(true)}
                />
            )}

            <Sidebar
                visible={menuVisible}
                onHide={() => setMenuVisible(false)}
                position="right"
                style={{
                    width: '230px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'start',
                }}>
                <Menu model={items} dir="rtl" />
            </Sidebar>
            <div className='iconsDiv'>
                <i onClick={bag} title='סל קניות' className="pi pi-shopping-cart p-overlay-badge" style={{ fontSize: '1.2rem', color: "white" }}>
                    <Badge value={count}></Badge>
                </i>
                <i onClick={deleteToken} title='יציאה' className="pi pi-sign-out" style={{ fontSize: '1.2rem', color: "white" }}></i>
                <i onClick={() => navigate("/login")} title='כניסה' className="pi pi-user" style={{ fontSize: '1.2rem', color: 'white' }}></i>

                <Sidebar style={{ width: "400px" }} visible={flag} onHide={() => dispatch(setFlag(false))}>
                    <h2>סל קניות</h2>
                    <p><Bag /></p>
                </Sidebar>
            </div>

            {!isMobile && <TabMenu model={items} />}

            <ConfirmDialog style={{ backgroundColor: 'white' }}
                group="headless"
                content={({ headerRef, contentRef, footerRef, hide, message }) => (
                    <div className="flex flex-column align-items-center p-5 surface-overlay border-round">
                        <div style={{ backgroundColor: 'var(--primary-color)' }} className="border-circle  inline-flex justify-content-center align-items-center h-6rem w-6rem -mt-8">
                            <i style={{ color: "white" }} className="pi pi-question text-5xl"></i>
                        </div>
                        <span className="font-bold text-2xl block mb-2 mt-4" ref={headerRef}>
                            {message.header}
                        </span>
                        <p className="mb-0" ref={contentRef}>
                            {message.message}
                        </p>
                        <div className="flex align-items-center gap-2 mt-4" ref={footerRef}>
                            <Button
                                label="התחבר"
                                onClick={(event) => {
                                    hide(event);
                                    navigate("/login")
                                }}
                                className="w-8rem"
                            ></Button>
                            <Button
                                label="לא עכשיו"
                                outlined
                                onClick={(event) => {
                                    hide(event);
                                }}
                                className="w-8rem"
                            ></Button>
                        </div>
                    </div>
                )}
            />
        </div>
    );
}