{
    let age = 17;
    if (age >= 18) {
        console.log("Eligible to vote");
    } else {
        console.log("Not eligible to vote");
    }
}

{
    let num = -5;
    if (num > 0) {
        console.log("Positive");
    } else if (num < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
}

{
    let marks = 82;
    if (marks >= 90) {
        console.log("Grade: A");
    } else if (marks >= 75) {
        console.log("Grade: B");
    } else if (marks >= 50) {
        console.log("Grade: C");
    } else {
        console.log("Grade: Fail");
    }
}

{
    let year = 2024;
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        console.log(year + " is a leap year");
    } else {
        console.log(year + " is not a leap year");
    }
}

{
    let a = 15;
    let b = 42;
    let c = 27;
    if (a >= b && a >= c) {
        console.log("Largest:", a);
    } else if (b >= a && b >= c) {
        console.log("Largest:", b);
    } else {
        console.log("Largest:", c);
    }
}

{
    let day = 3;
    switch (day) {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        case 4:
            console.log("Thursday");
            break;
        case 5:
            console.log("Friday");
            break;
        case 6:
            console.log("Saturday");
            break;
        case 7:
            console.log("Sunday");
            break;
        default:
            console.log("Invalid day");
    }
}

{
    let n = 7;
    let result = n % 2 === 0 ? "Even" : "Odd";
    console.log(n + " is " + result);
}

{
    console.log(5 == "5");
    console.log(5 === "5");
    console.log(0 == false);
    console.log(null == undefined);
    console.log(null === undefined);
    console.log(NaN === NaN);
    console.log(Boolean(0), Boolean(""), Boolean("hello"), Boolean([]), Boolean(null), Boolean(undefined), Boolean("0"));
}

{
    let enteredUser = "admin";
    let enteredPass = "1234";
    if (enteredUser === "admin" && enteredPass === "1234") {
        console.log("Welcome, admin!");
    } else {
        console.log("Wrong username or password");
    }
}

{
    let age = 8;
    if (age < 12 || age >= 60) {
        console.log("50% discount");
    } else {
        console.log("No discount");
    }
}
