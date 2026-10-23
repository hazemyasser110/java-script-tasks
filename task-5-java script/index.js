function arithmeticReport(a, b) {
    return {
        sum: a + b,
        difference: a - b,
        product: a * b,
        quotient: b === 0 ? null : a / b
    };
}
console.log(arithmeticReport(7,13));

function secondsToClock(seconds) {
    return {
        hours: Math.floor(seconds / 3600),
        minutes: Math.floor((seconds % 3600) / 60),
        seconds: seconds % 60
    };
}
console.log(secondsToClock(3661));

function numberclassfication(A) {
    if (A > 0 && A % 2 === 0) {
        return { parity: "even", sign: "positive" };
    }
    else if (A < 0 && A % 2 === 0) {
        return { parity: "even", sign: "negative" };
    }
    else if (A < 0 && A % 2 !== 0) {
        return { parity: "odd", sign: "negative" };
    }
    else if (A > 0 && A % 2 !== 0) {
        return { parity: "odd", sign: "positive" };
    }
    else {
        return { parity: "even", sign: "zero" };
    }
}

console.log(numberclassfication(7));

function largestOfThree(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    }
    else if (b >= a && b >= c) {
        return b;
    }
    else {
        return c;
    }
}

console.log(largestOfThree(4, 9, 12));   
console.log(largestOfThree(-8, 0, -5));

function gradeFor(score) {
    if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 100) {
        return "Invalid score";
    }
    else if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else if (score >= 70) {
        return "C";
    }
    else if (score >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

console.log(gradeFor(90));   
console.log(gradeFor(40)); 
console.log(gradeFor(105));  
console.log(gradeFor("90")); 

function calculate(a, operator, b) {
    switch (operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            if (b === 0) {
                return "Division by zero";
            }
            return a / b;

        default:
            return "Invalid operator";
    }
}

console.log(calculate(8, "/", 2));  
console.log(calculate(5, "+", 0));  
console.log(calculate(4, "^", 2));  
console.log(calculate(4, "-", 2));  

function isLeapYear(year) {
    if (year % 400 === 0) {
        return true;
    }
    
    else {
        return false;
    }
}

console.log(isLeapYear(2000)); 
console.log(isLeapYear(1200));
console.log(isLeapYear(2023));

function triangleType(a, b, c) {
if(a==b && b==c){
    return "equalitral triangle ";
}
else if (a==b || b==c||a==c ){
    return "isosales triangle";
}
else if(a !=b && b !=c && a !=c) {
    
     return "scalene triangle";
}
else if (a<0  || b <0  || c<0){
   return "invalid number";
}
}

console.log(triangleType(3, 3, 3));
console.log(triangleType(3, 2, 3));
console.log(triangleType(1, 2, 3));

function electricityBill(units) {
    if (units > 200) {
        return console.log(`your cost is ${units * 2}`);
    }
    else if (units > 100) {
        return console.log(`your cost is ${units * 1.5}`);
    }
    else if (units > 0) {
        return console.log(`your cost is ${units * 1}`);
    }
}

console.log(electricityBill(130));
console.log(electricityBill(201));
console.log(electricityBill(70));
function checkout(subtotal, isMember, delivery) {
    if (typeof subtotal !== "number" || !Number.isFinite(subtotal) || subtotal < 0) {
        return "Invalid subtotal";
    }

    let discount = 0;

    if (isMember && subtotal >= 1000) {
        discount = subtotal * 0.1;
    }

    let discountedSubtotal = subtotal - discount;
    let shipping;

    switch (delivery) {
        case "standard":
            if (discountedSubtotal >= 500) {
                shipping = 0;
            } else {
                shipping = 50;
            }
            break;

        case "express":
            shipping = 100;
            break;

        case "pickup":
            shipping = 0;
            break;

        default:
            return "Invalid delivery";
    }

    let total = discountedSubtotal + shipping;

    return {
        discount: discount,
        shipping: shipping,
        total: total
    };
}

console.log(checkout(1200, true, "standard"));
console.log(checkout(400, false, "standard"));

function roundingReport(x) {
    return {
        floor: Math.floor(x),
        ceil: Math.ceil(x),
        round: Math.round(x),
        trunc: Math.trunc(x)
    };
}

console.log(roundingReport(2.7));
console.log(roundingReport(-2.7));

function distance(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
}

console.log(distance(0, 0, 3, 4)); 
console.log(distance(2, 2, 2, 2)); 

function circleMeasurements(radius) {
    return {
        area: Math.PI * radius ** 2,
        circumference: 2 * Math.PI * radius
    };
}

console.log(circleMeasurements(1));
console.log(circleMeasurements(3));

function clamp(value, min, max) {
    return Math.max(min, Math.min(value, max));
}

console.log(clamp(15, 0, 10));  
console.log(clamp(-3, 0, 10)); 
console.log(clamp(5, 0, 10)); 

function absoluteDifference(a, b) {
    return Math.abs(a - b);
}

console.log(absoluteDifference(4, 20)); 
console.log(absoluteDifference(-3, 7)); 

function randomInteger(min, max, randomValue = Math.random()) {
    return Math.floor(randomValue * (max - min + 1)) + min;
}

console.log(randomInteger(1, 8, 0)); 
console.log(randomInteger(1, 6, 0.6)); 
console.log(randomInteger(1, 8));        

function digitCount(n) {
    n = Math.abs(Math.trunc(n));

    if (n === 0) {
        return 1;
    }

    let count = 0;

    while (n > 0) {
        n = Math.trunc(n / 10);
        count++;
    }

    return count;
}

console.log(digitCount(0));   
console.log(digitCount(-12345)); 
console.log(digitCount(7555559));    

function isPerfectSquare(n) {
    if (n < 0) {
        return false;
    }

    return Number.isInteger(Math.sqrt(n));
}

console.log(isPerfectSquare(49));  
console.log(isPerfectSquare(50));  
console.log(isPerfectSquare(-4));  
console.log(isPerfectSquare(0));   

function trigDegrees(degrees) {
    let radians = degrees * Math.PI / 180;

    return {
        sin: Math.sin(radians),
        cos: Math.cos(radians)
    };
}

console.log(trigDegrees(30));
console.log(trigDegrees(45));

function quadraticRoots(a, b, c) {
    if (a === 0) {
        if (b === 0) {
            if (c === 0) {
                return "Infinite solutions";
            }
            return [];
        }
        return [-c / b];
    }

    let discriminant = b * b - 4 * a * c;

    if (discriminant < 0) {
        return [];
    }

    if (discriminant === 0) {
        return [-b / (2 * a)];
    }

    let root1 = (-b - Math.sqrt(discriminant)) / (2 * a);
    let root2 = (-b + Math.sqrt(discriminant)) / (2 * a);

    return [root1, root2].sort((x, y) => x - y);
}
console.log(quadraticRoots(1, -5, 6)); 
console.log(quadraticRoots(1, 2, 1));  
console.log(quadraticRoots(1, 0, 1));
console.log(quadraticRoots(0, 2, -4)); 
console.log(quadraticRoots(0, 0, 0));  