import { useState } from 'react';
import { evaluate } from 'mathjs';
import './Calc.css';
export default function Calculator(){
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const handleClick = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === '=') {
      if (input.trim() === '') {
        setResult('Error');
        return;
      }
      try {
        const output = evaluate(input);
        setResult(output);
      } catch {
        setResult('Error');
      }
    } else {
      setInput(input + value);
    }
  };
  const buttons = [
    '7', '8', '9', '+',
    '4', '5', '6', '-',
    '1', '2', '3', '*',
    'C', '0', '=', '/',
  ];
  return (
    <div className="calculator-container">
      <h1>React Calculator</h1>
      <input type="text" value={input} readOnly />
      <div className="result-display">{result !== '' && <div>{result}</div>}</div>
      <div className="buttons">
        {buttons.map((btn, index) => (
          <button key={index} onClick={()=>handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};