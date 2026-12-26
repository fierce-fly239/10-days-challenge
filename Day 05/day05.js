{
    let fruits = ["Apple", "Banana", "Mango"];
    fruits.push("Orange");
    fruits.unshift("Grapes");
    fruits.pop();
    console.log(fruits);
    console.log("Length:", fruits.length);
    console.log("First:", fruits[0]);
    console.log("Last:", fruits[fruits.length - 1]);
    for (let i = 0; i < fruits.length; i++) {
        console.log((i + 1) + ". " + fruits[i]);
    }
}

{
    let marks = [45, 78, 90, 62, 85];
    let sum = 0;
    for (let mark of marks) {
        sum = sum + mark;
    }
    console.log("Sum:", sum);
    console.log("Average:", sum / marks.length);
}

{
    let numbers = [12, 5, 89, 34, 7];
    let max = numbers[0];
    let min = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }
    console.log("Max:", max);
    console.log("Min:", min);
}

{
    let numbers = [1, 2, 3, 4, 5];
    let names = ["aman", "riya", "kabir"];
    console.log(numbers.map((n) => n * 2));
    console.log(names.map((name) => name.toUpperCase()));
}

{
    let numbers = [10, 55, 80, 20, 65];
    let marks = [35, 78, 40, 22, 91];
    console.log(numbers.filter((n) => n > 50));
    console.log(marks.filter((m) => m >= 40));
}

{
    let cart = [199, 499, 299];
    let total = cart.reduce((sum, price) => sum + price, 0);
    console.log("Cart total:", total);
}

{
    let numbers = [7, 9, 12, 15, 18];
    let fruits = ["Apple", "Banana", "Mango"];
    console.log("First even:", numbers.find((n) => n % 2 === 0));
    console.log(fruits.includes("Mango"));
    console.log(fruits.includes("Kiwi"));
    console.log(fruits.indexOf("Banana"));
    console.log(fruits.indexOf("Kiwi"));
}

{
    let numbers = [40, 100, 1, 5, 25, 10];
    console.log([...numbers].sort());
    console.log([...numbers].sort((a, b) => a - b));
    console.log([...numbers].sort((a, b) => b - a));
    console.log("plain sort() compares numbers as text, and \"1\" comes before \"2\", so 100 goes before 25");
}

{
    let numbers = [1, 2, 2, 3, 4, 4, 5];
    let unique = numbers.filter((n, index) => numbers.indexOf(n) === index);
    console.log(unique);
}

{
    let marks = [35, 78, 40, 22, 91];
    console.log(marks.filter((m) => m >= 40).map((m) => m + 5));
}
