{
    function greet(name) {
        return "Hello, " + name + "!";
    }
    console.log(greet("Aman"));
    console.log(greet("Riya"));
}

{
    function add(a, b) {
        return a + b;
    }
    function multiply(a, b) {
        return a * b;
    }
    console.log(add(5, 3));
    console.log(multiply(4, 6));
}

{
    function isEven(n) {
        return n % 2 === 0;
    }
    console.log(isEven(10));
    console.log(isEven(7));
}

{
    let isEvenArrow = (n) => n % 2 === 0;
    let square = (n) => n * n;
    console.log(isEvenArrow(8));
    console.log(square(9));
}

{
    function maxOfThree(a, b, c) {
        let max = a;
        if (b > max) {
            max = b;
        }
        if (c > max) {
            max = c;
        }
        return max;
    }
    console.log(maxOfThree(10, 45, 23));
}

{
    function area(width, height = width) {
        return width * height;
    }
    console.log(area(5));
    console.log(area(5, 3));
}

{
    function isLeapYear(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    }
    for (let year = 2000; year <= 2024; year++) {
        if (isLeapYear(year)) {
            console.log(year);
        }
    }
}

{
    function factorial(n) {
        let fact = 1;
        for (let i = 1; i <= n; i++) {
            fact = fact * i;
        }
        return fact;
    }
    function sumOfDigits(number) {
        let sum = 0;
        while (number > 0) {
            sum = sum + (number % 10);
            number = Math.floor(number / 10);
        }
        return sum;
    }
    console.log(factorial(5));
    console.log(factorial(0));
    console.log(sumOfDigits(4567));
}

{
    let x = 10;
    function showX() {
        let x = 20;
        console.log(x);
    }
    showX();
    console.log(x);

    if (true) {
        let y = 5;
    }
    console.log(typeof y);
    console.log("y was made inside the if block, so it doesn't exist outside it");
}

{
    function calculator(a, operator, b) {
        switch (operator) {
            case "+":
                return a + b;
            case "-":
                return a - b;
            case "*":
                return a * b;
            case "/":
                if (b === 0) {
                    return "Cannot divide by zero";
                }
                return a / b;
            default:
                return "Unknown operator";
        }
    }
    console.log(calculator(10, "+", 5));
    console.log(calculator(10, "-", 5));
    console.log(calculator(10, "*", 5));
    console.log(calculator(10, "/", 0));
    console.log(calculator(10, "%", 3));
}
