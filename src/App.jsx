import Display from './components/display';
import Butcon from './components/butcon';
import sty from './App.module.css';
function app(){
   return(<>
   <div className={sty.calculator}>
          <Display></Display>
         <Butcon></Butcon>
   </div>
   

   </>)
}
export default app;