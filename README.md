# 10 Days Challenge

My solutions for the 10 day JavaScript challenge at Vedam. New tasks come every day and I push that day's file here.

**Progress: 7/10**

| Day | Topic | Code |
|---|---|---|
| 1 | Variables, data types, operators, template literals | [day01.js](Day%2001/day01.js) |
| 2 | Conditions, logical operators, ternary, switch | [day02.js](Day%2002/day02.js) |
| 3 | Loops, break and continue, nested loops | [day03.js](Day%2003/day03.js) |
| 4 | Functions, arrow functions, default parameters, scope | [day04.js](Day%2004/day04.js) |
| 5 | Arrays, map, filter, reduce, find, sort | [day05.js](Day%2005/day05.js) |
| 6 | Objects, methods and this, array of objects, string methods | [day06.js](Day%2006/day06.js) |
| 7 | DOM basics, selecting and changing elements | [day07.js](Day%2007/day07.js) |

## What surprised me

**Day 2**
- `5 == "5"` is true. Java won't even compile that, but JS converts the text to a number first.
- `NaN === NaN` is false, so NaN is not even equal to itself.
- `Boolean("0")` is true but `Boolean(0)` is false, because "0" is a string that isn't empty.

## How to run

You need [Node.js](https://nodejs.org) installed.

```bash
git clone https://github.com/fierce-fly239/10-days-challenge.git
cd 10-days-challenge
node "Day 01/day01.js"
```

Change the folder and file name to run a different day. Day 7 works on a web page, so open `Day 07/index.html` in a browser instead.

## Made by

Vrishank, B.Tech CSE student at Vedam ([GitHub](https://github.com/fierce-fly239))
