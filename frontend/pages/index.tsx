import React, { useState, useCallback } from 'react';

export default function Home() {
  const [display, setDisplay] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const inputNumber = useCallback((num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  }, [display, waitingForOperand]);

  const inputDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  }, [display, waitingForOperand]);

  const clear = useCallback(() => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  }, []);

  const performOperation = useCallback(async (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation && !waitingForOperand) {
      setIsLoading(true);
      try {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3000';
    const res = await fetch(`${apiBase}/calculate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ op: operation, a: previousValue, b: inputValue }),
    });
    const data = await res.json();
        const result = data?.result ?? null;

        if (result !== null) {
          setDisplay(String(result));
          setPreviousValue(result);
        }
      } catch (error) {
        console.error('Calculation error:', error);
        setDisplay('Error');
      } finally {
        setIsLoading(false);
      }
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  }, [display, previousValue, operation, waitingForOperand]);

  const performCalculation = useCallback(async () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation && !waitingForOperand) {
      setIsLoading(true);
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3000';
        const res = await fetch(`${apiBase}/calculate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ op: operation, a: previousValue, b: inputValue }),
        });
        const data = await res.json();
        const result = data?.result ?? null;

        if (result !== null) {
          setDisplay(String(result));
          setPreviousValue(null);
          setOperation(null);
          setWaitingForOperand(true);
        }
      } catch (error) {
        console.error('Calculation error:', error);
        setDisplay('Error');
      } finally {
        setIsLoading(false);
      }
    }
  }, [display, previousValue, operation, waitingForOperand]);

  const containerStyle: React.CSSProperties = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #16a34a 0%, #059669 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '20px',
  };

  const cardStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '24px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)',
    maxWidth: '400px',
    width: '100%',
    textAlign: 'center',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '8px',
    background: 'linear-gradient(135deg, #16a34a 0%, #059669 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: '1rem',
    color: '#718096',
    marginBottom: '30px',
    fontWeight: '400',
  };

  const loadingSpinnerStyle: React.CSSProperties = {
    width: '40px',
    height: '40px',
    border: '4px solid #e2e8f0',
    borderTop: '4px solid #16a34a',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  const displayStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
    borderRadius: '16px',
    padding: '20px',
    marginBottom: '20px',
    border: '2px solid #e2e8f0',
    textAlign: 'right',
    fontSize: '2rem',
    fontWeight: '600',
    color: '#2d3748',
    minHeight: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  };

  const keypadStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '20px',
  };

  const buttonBaseStyle: React.CSSProperties = {
    padding: '20px',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.2rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    outline: 'none',
    minHeight: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const numberButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    background: 'white',
    border: '2px solid #e2e8f0',
    color: '#2d3748',
  };

  const operationButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    background: 'linear-gradient(135deg, #16a34a 0%, #059669 100%)',
    color: 'white',
    boxShadow: '0 4px 15px rgba(22, 163, 74, 0.3)',
  };

  const equalsButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    color: 'white',
    boxShadow: '0 4px 15px rgba(5, 150, 105, 0.3)',
    gridColumn: 'span 2',
  };

  const clearButtonStyle: React.CSSProperties = {
    ...buttonBaseStyle,
    background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
    color: 'white',
    boxShadow: '0 4px 15px rgba(220, 38, 38, 0.3)',
  };

  return (
    <div style={containerStyle}>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .calc-button:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15) !important;
          }
          .calc-button:active {
            transform: translateY(0) !important;
          }
          .spinner {
            animation: spin 1s linear infinite;
          }
        `
      }} />

      <div style={cardStyle}>
        <h1 style={titleStyle}>Calculator</h1>
        <p style={subtitleStyle}>Sustainable calculations for an eco-friendly future</p>

        <div style={displayStyle}>
          {isLoading ? (
            <div style={{...loadingSpinnerStyle}} className="spinner"></div>
          ) : (
            <span>{display}</span>
          )}
        </div>

        <div style={keypadStyle}>
          <button style={clearButtonStyle} className="calc-button" onClick={clear}>
            C
          </button>
          <button style={operationButtonStyle} className="calc-button" onClick={() => performOperation('/')}>
            ÷
          </button>
          <button style={operationButtonStyle} className="calc-button" onClick={() => performOperation('*')}>
            ×
          </button>
          <button style={operationButtonStyle} className="calc-button" onClick={() => performOperation('-')}>
            −
          </button>

          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('7')}>
            7
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('8')}>
            8
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('9')}>
            9
          </button>
          <button style={{...operationButtonStyle, gridRow: 'span 2'}} className="calc-button" onClick={() => performOperation('+')}>
            +
          </button>

          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('4')}>
            4
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('5')}>
            5
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('6')}>
            6
          </button>

          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('1')}>
            1
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('2')}>
            2
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={() => inputNumber('3')}>
            3
          </button>
          <button style={{...equalsButtonStyle, gridRow: 'span 2'}} className="calc-button" onClick={performCalculation}>
            =
          </button>

          <button style={{...numberButtonStyle, gridColumn: 'span 2'}} className="calc-button" onClick={() => inputNumber('0')}>
            0
          </button>
          <button style={numberButtonStyle} className="calc-button" onClick={inputDecimal}>
            .
          </button>
        </div>
      </div>
    </div>
  );
}
