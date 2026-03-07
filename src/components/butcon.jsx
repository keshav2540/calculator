import sty from "./butcon.module.css";

const Butcon = ({onButtonClick}) => {
  const butname = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "0",
    "9",
     ".",
     "(",
     ")",
    "=",
   
  ];
  return (
    <>
      <div className={sty.buttonContainer}>
        {butname.map((buttonname) => (
          <button key={buttonname} className={sty.button} onClick={()=>onButtonClick(buttonname)}>{buttonname}</button>
        ))}
      </div>
    </>
  );
};
export default Butcon;
