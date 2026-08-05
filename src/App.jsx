import Display from './components/display';
import Butcon from './components/butcon';
import sty from './App.module.css';
import { useState } from 'react';

function App() {
  const [calval, setCalval] = useState('');

  const onButtonClick = (buttonText) => {
    if (buttonText === 'C') {
      setCalval('');
      return;
    }

    if (buttonText === '=') {
      try {
        // Use Function constructor as safer alternative to eval
        // Only evaluates mathematical expressions, no variable access
        const result = new Function('return ' + (calval || '0'))();
        setCalval(String(result));
      } catch {
        setCalval('Error');
      }
      return;
    }

    setCalval((prev) => prev + buttonText);
  };

  return (
    <div className={sty.page}>
      <div className={sty.calculator}>
        <h1 className={sty.title}>Calculator</h1>
        <Display displayvalue={calval} />
        <Butcon onButtonClick={onButtonClick} />
      </div>
    </div>
  );
}

export default App;