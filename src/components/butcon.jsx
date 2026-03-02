import sty from "./butcon.module.css";

const Butcon = () => {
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
    "9",
    "0",
    ".",
  ];
  return (
    <>
      <div className={sty.buttonContainer}>
        {butname.map((buttonname) => (
          <button className={sty.button}>{buttonname}</button>
        ))}
      </div>
    </>
  );
};
export default Butcon;
