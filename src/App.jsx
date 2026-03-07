import Display from './components/display';
import Butcon from './components/butcon';
import sty from './App.module.css';
import { useState } from 'react';
function app(){
   let [calval,setcalval]=useState("");
   const onButtonClick=(buttonText)=>{
      if(buttonText==='C'){
       setcalval("");
      }
      else if(buttonText==='='){
       setcalval(eval(calval))
      }
      else{
         setcalval(calval+buttonText);
      } 
      console.log(calval+buttonText);
   }
   return(<>
   <div className={sty.calculator}>
          <Display displayvalue={calval}></Display>
         <Butcon 
         onButtonClick={onButtonClick}></Butcon>
   </div>
   </>)
}
export default app;