{
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }

    let n = 10;
    while (n >= 1) {
        console.log(n);
        n--;
    }
}

{
    for (let i = 2; i <= 20; i += 2) {
        console.log(i);
    }

    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}

{
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        sum = sum + i;
    }
    console.log("Sum:", sum);
}

{
    let num = 7;
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + num * i);
    }
}

{
    let n = 5;
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }
    console.log(n + "! = " + fact);
}

{
    let num = 4567;
    let sum = 0;
    while (num > 0) {
        sum = sum + (num % 10);
        num = Math.floor(num / 10);
    }
    console.log("Sum of digits:", sum);
}

{
    for (let i = 1; i <= 15; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

{
    for (let row = 1; row <= 5; row++) {
        let line = "";
        for (let col = 1; col <= row; col++) {
            line = line + "*";
        }
        console.log(line);
    }
}

{
    for (let i = 1; i <= 10; i++) {
        if (i === 5) {
            continue;
        }
        if (i === 9) {
            break;
        }
        console.log(i);
    }
}

{
    let text = "javascript is fun";
    let count = 0;
    for (let letter of text) {
        if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
            count++;
        }
    }
    console.log("Vowels:", count);
}
