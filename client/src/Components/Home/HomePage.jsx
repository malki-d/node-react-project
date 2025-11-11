import { Button } from 'primereact/button';
import { useNavigate } from 'react-router-dom';
import { scrollToTop } from
    "../App/AuthReducer"
import { useDispatch } from "react-redux"
import { useEffect } from 'react';
import { Image } from 'primereact/image';
const HomePage = () => {
  const navigate = useNavigate()
         const dispatch = useDispatch()
useEffect(()=>{
dispatch(scrollToTop(0))
},[])
  return (
    <>
      <div
        style={{
          backgroundImage: "url('p1.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          height: '600px',
          position: 'relative'
        }}>
        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(to top,rgba(0,0,0,0),rgba(0,0,0,1))', position: 'absolute', zIndex: '100' }}> </div>
        <div style={{ display: 'grid', placeContent: 'center', textAlign: 'center', width: '100%', height: '80%', color: 'white', position: 'absolute', zIndex: '200', }}>
          <p>s0583235032@gmail.com :קולקציות חדשות! לקטלוג המלא במייל</p>
          <h1>THE PERFECT GIFT</h1>

        </div>
      </div>
      <div className="flex flex-wrap justify-content-center gap-4 mt-6 mb-6">
        <div
          className="w-full sm:w-9 md:w-5 lg:w-3 h-30rem flex flex-column align-items-center bg-cover bg-center"
          style={{
            backgroundImage: "url('/tinok.webp')",
          }}
        >            <Button onClick={() => navigate("/babies")} label="תינוקות" style={{ width: '50%', top: '80%', backgroundColor: 'white', color: 'black', borderRadius: 'none' }}
          />
        </div>
        <div
        className="w-full sm:w-9 md:w-5 lg:w-3 h-30rem flex flex-column align-items-center bg-cover bg-center"
          style={{
           
            backgroundImage: "url('/isha.webp')",
            
          }}
        ><Button onClick={() => navigate("/women")} label="נשים" style={{ width: '50%', top: '80%', backgroundColor: 'white', color: 'black', borderRadius: 'none' }} /></div>
        <div
        className="w-full sm:w-9 md:w-5 lg:w-3 h-30rem flex flex-column align-items-center bg-cover bg-center"
          style={{
           
            backgroundImage: "url('/gever.webp')",
            
          }}
        ><Button onClick={() => navigate("/men")} label="גברים" style={{ width: '50%', top: '80%', backgroundColor: 'white', color: 'black', borderRadius: 'none' }} /></div>
        <div
        className="w-full sm:w-9 md:w-5 lg:w-3 h-30rem flex flex-column align-items-center bg-cover bg-center"
          style={{
            
            backgroundImage: "url('/labait.webp')",
        
          }}
        >            <Button onClick={() => navigate("/home")} label="מתנות לבית" style={{ width: '50%', top: '80%', backgroundColor: 'white', color: 'black', borderRadius: 'none' }} />
        </div>
        <div
        className="w-full sm:w-9 md:w-5 lg:w-3 h-30rem flex flex-column align-items-center bg-cover bg-center"
          style={{
           
            backgroundImage: "url('/bearov.webp')"
          }}
        ><Button label="...בקרוב" style={{ width: '50%', top: '80%', backgroundColor: 'white', color: 'black', borderRadius: 'none' }} /></div>
        <div
        className="w-full sm:w-9 md:w-5 lg:w-3 h-30rem flex flex-column align-items-center bg-cover bg-center"
          style={{
           
            backgroundImage: "url('/bekarov.webp')",
          
          }}
        ><Button label="...בקרוב" style={{ width: '50%', top: '80%', backgroundColor: 'white', color: 'black', borderRadius: 'none' }} /></div>
      </div>
      <div className='flex flex-wrap' style={{ width: '99vw', borderTop: 'solid 1px grey', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className='w-full sm:w-98% lg:w-6  ' style={{height:'1000px', backgroundImage: 'url(about.webp)', backgroundSize: 'cover',backgroundPosition:'center' }}></div>

        <div className='w-full sm:w-9 lg:w-6' style={{ gap: '30px', fontSize: '20px', padding: '10vw', textAlign: 'right', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ margin: '0' }}>PERFECT ACCESSORIES
          </h4>
          <h1 style={{ margin: '0' }}>קצת עלינו
          </h1>
          <p style={{ margin: '0' }}>הפריטים בפרפקט עוצבו כולם מתוך אהבה והשקעה אין סופית. החל מבחירת החומרים והצבעים ועד לטקסטים הנלווים, אריזות המתנה והכרטיסים הייחודיים שמצטרפים אליהן. הקולקציות מקוריות ומושקעות ולא תוכלו למצוא אותן בשום מקום אחר.</p>

          <p style={{ margin: '0' }}> לכל פריט של ״פרפקט״ נלווה ערך רגשי. יש מאחוריו רגשות וסיפור שלם. בין אם תבחרו בתיק, תכשיט, סט לתינוק או כל דבר אחר, אתם תתרגשו להחזיק את המוצר שלנו ביד, ויותר מזה- תתרגשו להעניק אותו לאנשים שאתם אוהבים.</p>

          <p style={{ margin: '0' }}>  אנחנו משקיעים ושואפים ליצור פריטים ייחודיים שמרחיבים את הלב, ויוצרים חוויה וענין מעבר לשימוש הרגיל במוצר. ההדים שאנחנו מקבלים למוצרי פרפקט שנרכשים כמתנות מוכיחים לנו עד כמה אנשים מוקירים ומעריכים את הרגש וההשקעה הנלווים לכל מוצר שלנו.</p>
        </div>
      </div>
    </>
  )
}
export default HomePage