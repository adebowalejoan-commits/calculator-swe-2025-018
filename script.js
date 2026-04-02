const calculator = {
    displayValue: '0',
    firstValue: null,
    operator: null,
    nextOperatorResets: false,

    updateDisplay() {
        document.getElementById('display').value = this.displayValue;
    },

    number(digit) {
        if (this.nextOperatorResets) {
            this.displayValue = digit;
            this.nextOperatorResets = false;
        } else {
            if (this.displayValue === '0' && digit !== '.') {
                this.displayValue = digit;
            } else {
                this.displayValue += digit;
            }
        }
        this.updateDisplay();
    },

    decimal() {
        if (this.nextOperatorResets) {
            this.displayValue = '0.';
            this.nextOperatorResets = false;
        } else {
            if (!this.displayValue.includes('.')) {
                this.displayValue += '.';
            }
        }
        this.updateDisplay();
    },

    operation(op) {
        const currentValue = parseFloat(this.displayValue);

        if (this.firstValue === null) {
            this.firstValue = currentValue;
        } else if (this.operator) {
            const result = this.performCalculation(this.firstValue, currentValue, this.operator);
            this.displayValue = String(result);
            this.firstValue = result;
            this.updateDisplay();
        }

        this.operator = op;
        this.nextOperatorResets = true;
    },

    performCalculation(prev, current, op) {
        switch (op) {
            case '+':
                return prev + current;
            case '-':
                return prev - current;
            case '*':
                return prev * current;
            case '/':
                return current !== 0 ? prev / current : 0;
            default:
                return current;
        }
    },

    calculate() {
        if (this.operator && this.firstValue !== null) {
            const currentValue = parseFloat(this.displayValue);
            const result = this.performCalculation(this.firstValue, currentValue, this.operator);
            this.displayValue = String(result);
            this.firstValue = null;
            this.operator = null;
            this.nextOperatorResets = true;
            this.updateDisplay();
        }
    },

    clear() {
        this.displayValue = '0';
        this.firstValue = null;
        this.operator = null;
        this.nextOperatorResets = false;
        this.updateDisplay();
    },

    toggleSign() {
        const currentValue = parseFloat(this.displayValue);
        this.displayValue = String(-currentValue);
        this.updateDisplay();
    },

    percent() {
        const currentValue = parseFloat(this.displayValue);
        this.displayValue = String(currentValue / 100);
        this.updateDisplay();
    }
};

// Initialize display on page load
document.addEventListener('DOMContentLoaded', () => {
    calculator.updateDisplay();
});
