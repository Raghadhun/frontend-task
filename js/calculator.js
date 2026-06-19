document.addEventListener('DOMContentLoaded', () => {
    const calcHistory = document.getElementById('calcHistory');
    const calcCurrent = document.getElementById('calcCurrent');
    const buttons = document.querySelectorAll('.btn-modern');

    let currentInput = ''; 
    let isCalculated = false;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;
            const value = button.dataset.value;

            switch (action) {
                case 'number':
                    appendNumber(value);
                    break;
                case 'operator':
                    appendOperator(value);
                    break;
                case 'decimal':
                    appendDecimal();
                    break;
                case 'delete':
                    deleteLast();
                    break;
                case 'clear':
                    clearAll();
                    break;
                case 'calculate':
                    performCalculation();
                    break;
            }
            updateScreen();
        });
    });

    function appendNumber(num) {
        if (currentInput === '0' || isCalculated) {
            currentInput = num;
            isCalculated = false;
        } else {
            currentInput += num;
        }
    }

    function appendOperator(op) {
        if (currentInput === '' && op !== '-') return; 
        
        const lastChar = currentInput.slice(-1);
        
        if (['+', '-', '*', '/'].includes(lastChar)) {
            currentInput = currentInput.slice(0, -1) + op;
        } else {
            currentInput += op;
        }
        isCalculated = false;
    }

    function appendDecimal() {
        if (isCalculated) {
            currentInput = '0.';
            isCalculated = false;
            return;
        }

    
        const expressions = currentInput.split(/[\+\-\*\/]/);
        const currentNum = expressions[expressions.length - 1];

        if (!currentNum.includes('.')) {
            currentInput += currentNum === '' ? '0.' : '.';
        }
    }

    function deleteLast() {
        if (isCalculated) {
            clearAll();
        } else {
            currentInput = currentInput.slice(0, -1);
            if (currentInput === '') currentInput = '0';
        }
    }

    function clearAll() {
        currentInput = '0';
        calcHistory.innerText = '';
        isCalculated = false;
    }

    function performCalculation() {
        if (currentInput === '' || currentInput === '0') return;

        try {
            
            calcHistory.innerText = formatDisplay(currentInput) + ' =';

            
            let result = new Function(`return (${currentInput})`)();

            
            if (result % 1 !== 0) {
                result = parseFloat(result.toFixed(6));
            }

            currentInput = result.toString();
            isCalculated = true;
        } catch (error) {
            currentInput = 'Error';
            isCalculated = true;
        }
    }

    
    function formatDisplay(expr) {
        return expr
            .replace(/\*/g, ' × ')
            .replace(/\//g, ' ÷ ')
            .replace(/\+/g, ' + ')
            .replace(/\-/g, ' − ');
    }

    function updateScreen() {
        if (currentInput === '') currentInput = '0';
        calcCurrent.innerText = formatDisplay(currentInput);
    }
});