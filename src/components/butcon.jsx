import sty from './butcon.module.css';

const Butcon = ({ onButtonClick }) => {
  const buttons = [
   'C', '(', ')', '/',
   '7', '8', '9', '*',
   '4', '5', '6', '-',
   '1', '2', '3', '+',
   '0', '.', '='
  ];

  const getButtonClass = (buttonName) => {
   if (buttonName === 'C') return `${sty.button} ${sty.clear}`;
   if (buttonName === '=') return `${sty.button} ${sty.equals}`;
   if (['+', '-', '*', '/'].includes(buttonName)) return `${sty.button} ${sty.operator}`;
   return `${sty.button} ${sty.number}`;
  };

  return (
   <div className={sty.buttonContainer}>
     {buttons.map((buttonName) => (
       <button
         key={buttonName}
         type="button"
         className={getButtonClass(buttonName)}
         onClick={() => onButtonClick(buttonName)}
       >
         {buttonName}
       </button>
     ))}
   </div>
  );
};

export default Butcon;
