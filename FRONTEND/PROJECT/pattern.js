/*let sum = 4 + 2;
console.log(sum);*/

//Bonus: List of Prime Numbers from 1 to N

/*let n = parseInt(prompt("Enter upper limit:"));  // or hardcode like: let n = 50;
console.log(`Prime numbers from 1 to ${n} are:`);

for (let num = 2; num <= n; num++) {
    let isPrime = true;
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) console.log(num);
}*/

/*function firstReapeting(n) {


    var a = [2, 4, 2, 4, 6, 7];
    var count = 0;

    for (var i = 0; i < n; i++) {
        for (var j = i + 1; j < n; j++) {
            if (a[i] == a[j]) {
                count++;
            }                        
        }
        if (count != 1)  
        console.log(a[i]);
        count = 0;
    }
}
console.log(firstReapeting(6));*/

//Count Vowels in a string

/*function countVowels(str) {
    
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u' || str[i] == 'A' || str[i] == 'E' || str[i] == 'I' || str[i] == 'O' || str[i] == 'U') {
            count++;                                 
        }
    }
    return count;
}
console.log(countVowels("Piyushmishra"));*/

//Merge two arrays

/*let a = [1, 2], b = [3, 4, 5, 6, 7, 8];

console.log([...a, ...b]);*/

//Check if Two Strings are Anagrams


//Part 2 - Top 20 JavaScript Interview Questions and Answers

//1. Difference between var, let, and const

//Reverse a string

/*let str = "Hello";
console.log(str.split("").reverse().join(""));*/

//Fibonacci series

/*function fib(n) {
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        console.log(a);
        [a, b] = [b, a + b];
    }
}
console.log(fib(7));*/

//Capitalize first letter

/*let str = "hello world";
let result = str.charAt(0).toUpperCase();

for

console.log(result);*/

// Reverse an Array

/*let arr = [1,2,3,4,5];
console.log(arr.reverse());
console.log(arr[2]);*/

// Find Maximum in array

/*let arr = [10,5,22,7];
console.log(Math.max(...arr));*/

// Find Minimum in array

/*let arr = [10,5,22,7];
console.log(Math.min(...arr));*/

// Average of Elements

/*let arr = [1,2,3,4,5];
console.log(arr.reduce((a,b)=>a+b,0)/arr.length);*/

// Remove Duplicates

/*let arr = [1,2,2,3,4,4,5];
console.log([...new Set(arr)]);*/

// Second Largest Number

/*let arr = [10,30,20,40];
console.log(arr.sort((a,b)=>b-a)[1]);*/

// Merge Two Arrays

/*let a=[1,2], b=[3,4];
let c=[];
c=a.concat(b);
console.log(c);*/

// Count Frequency of each element

/*let arr = [1,2,2,3,1];
let freq = {};
arr.forEach(x=>freq[x]=(freq[x]||0)+1);
console.log(freq);*/

// Rotate Array by 1

/*let arr = [1,2,3,4,5];
arr.unshift(arr.pop());
console.log(arr);*/

// Find Missing Number in Array (1-N)

/*let arr=[1,2,4,5], n=5;
console.log(n*(n+1)/2 - arr.reduce((a,b)=>a+b,0));*/

// Find Pair with Given Sum

/*let arr=[2,7,11,15], target=9;

for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]+arr[j]==target){
            console.log(arr[i],arr[j]);
        }
    }
}*/

// Important question
// Fibonacci Series

/*let n = 10;
let fib = [0, 1];
for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
}
console.log(fib);*/

// Sort Array (without sort() method)

/*let arr = [5, 2, 9, 1, 7];
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if(arr[i] > arr[j])
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}
console.log(arr[arr.length-2]);*/

// Merge Two Arrays

/*let a = [1, 2, 3], b = [4, 5, 6];
let merged = [];
for (let i = 0; i < a.length; i++) merged.push(a[i]);
for (let j = 0; j < b.length; j++) merged.push(b[j]);
console.log(merged[2]);*/

// Staircase

/*function StaircaseValue(n) {
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= n - i; j++) {
            row = row + " ";
        }
        for (let j = 1; j <= i; j++) {
            row = row + "#";
        }
        console.log(row);
    }
}
console.log(StaircaseValue(5));*/

// Right Angle Triangle Stars

/*function TriangleStars(n) {
    for (let i = 1; i <= n; i++) {
        let line = "";
        for (let j = 1; j <= i; j++) {
            line = line + "*";
        }
        console.log(line);
    }
}
console.log(TriangleStars(3));*/

// Hollow square

/*let n67 = 5;
for (let i = 1; i <= n67; i++) {
    let row = "";
    for (let j = 1; j <= n67; j++) {
        if (i === 1 || i === n67 || j === 1 || j === n67) {
            row += "*";
        }
        else {
            row += " ";
        }
    }
    console.log(row);
}*/

// Number triangle 

/*let n68 = 5;
for (let i = 1; i <= n68; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j + " ";
    }
    console.log(row);
}*/

// Inverted number triangle 

/*let n69 = 5;
for (let i = n69; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j + " ";
    }
    console.log(row);
}*/

// Floyd's Triangle

/*let n70 = 5, num70 = 1;
for (let i = 1; i <= n70; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += num70++ + " ";
    }
    console.log(row);
}*/

// Pascal's Triangle

/*let n71 = 5;
for (let i = 0; i < n71; i++) {
    let row = " ".repeat(n71 - i);
    let val = 1;
    for (let j = 0; j <= i; j++) {
        row += val + " ";
        val = val * (i - j) / (j + 1);
    }
    console.log(row);
}*/

// 72. Star plus pattern

/*let n72 = 5;
for (let i = 1; i <= n72; i++) {
  let row = "";
  for (let j = 1; j <= n72; j++) {
    if (i === Math.ceil(n72 / 2) || j === Math.ceil(n72 / 2)) row += "* ";
    else row += "  ";
  }
  console.log(row);
}*/

// X pattern

/*let n73 = 5;
for (let i = 1; i <= n73; i++) {
    let row = "";
    for (let j = 1; j <= n73; j++) {
        if (i === j || j === n73 - i + 1) {
            row += "* ";
        }
        else {
            row += "  ";
        }
    }
    console.log(row);
}*/

// Right Triangle Alphabet Pattern

/*function rightTriangleAlpha(n) {
  let ch = 65;
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
      row += String.fromCharCode(ch) + " ";
    }
    console.log(row);
    ch++;
  }
}
rightTriangleAlpha(5);*/

// Sequential Alphabet Triangle

/*function sequentialAlphabet(n){
    let ch = 65;
    for (let i=1;i<=n;i++) {
        let res = "";
        for (let j=1;j<=i;j++) {
            res += String.fromCharCode(ch) + " ";
            ch++;
        }
        console.log(res);
    }
}
sequentialAlphabet(5);*/

// Inverted Alphabet Triangle

/*function invertedTriangle(n) {
    let ch = 65;
    for (let i=n;i>=1;i--) {
        let res = "";
        for (let j=1;j<=i;j++) {
            res += String.fromCharCode(ch) + " ";
        }
        console.log(res);
        ch++;
    }
}
invertedTriangle(5);*/