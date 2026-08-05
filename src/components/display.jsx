
import sty from './Display.module.css';

const Display = ({ displayvalue }) => {
  return (
    <>
      <input className={sty.display} type="text" value={displayvalue} readOnly />
    </>
  );
};

export default Display;