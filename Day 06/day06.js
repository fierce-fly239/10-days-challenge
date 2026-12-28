{
    let student = {
        name: "Riya",
        age: 20,
        course: "CS",
        marks: { html: 80, css: 75, js: 90 }
    };
    console.log(student.name);
    console.log(student.marks.js);
    console.log(student["course"]);
    student.city = "Pune";
    student.age = 21;
    delete student.course;
    console.log(student);
}

{
    let marks = { html: 80, css: 75, js: 90 };
    let total = 0;
    let count = 0;
    for (let subject in marks) {
        console.log(subject + ": " + marks[subject]);
        total = total + marks[subject];
        count++;
    }
    console.log("Total:", total);
    console.log("Average:", (total / count).toFixed(2));
}

{
    let student = {
        name: "Riya",
        age: 21,
        introduce() {
            return `Hi, I am ${this.name} and I am ${this.age} years old.`;
        }
    };
    console.log(student.introduce());
}

{
    let products = [
        { name: "Pen", price: 10, inStock: true },
        { name: "Book", price: 250, inStock: false },
        { name: "Bag", price: 800, inStock: true }
    ];
    console.log(products.filter((p) => p.inStock).map((p) => p.name));
    console.log("Total price:", products.reduce((sum, p) => sum + p.price, 0));
    console.log(products.find((p) => p.name === "Book"));
}

{
    let text = "  Hello JavaScript  ";
    let trimmed = text.trim();
    console.log(trimmed);
    console.log(trimmed.toUpperCase());
    console.log(trimmed.length);
    console.log(trimmed.replace("JavaScript", "World"));
    console.log(trimmed.includes("Script"));
    console.log(trimmed.slice(0, 5));
}

{
    let sentence = "I love learning JavaScript";
    console.log("Words:", sentence.split(" ").length);

    let word = "hello";
    console.log(word.split("").reverse().join(""));

    let reversed = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversed = reversed + word[i];
    }
    console.log(reversed);
}

{
    function isPalindrome(text) {
        let lower = text.toLowerCase();
        let reversed = lower.split("").reverse().join("");
        return lower === reversed;
    }
    console.log(isPalindrome("madam"));
    console.log(isPalindrome("hello"));
    console.log(isPalindrome("Madam"));
}

{
    let sentence = "learning js is fun";
    let words = sentence.split(" ").map((word) => word[0].toUpperCase() + word.slice(1));
    console.log(words.join(" "));
}

{
    let word = "banana";
    let counts = {};
    for (let ch of word) {
        counts[ch] = (counts[ch] || 0) + 1;
    }
    console.log(counts);
}
