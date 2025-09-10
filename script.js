//Question 1. Reverse a string


function reverseString(str) {
        return str.split("").reverse().join("");
}
let str="Javascript";
let reversed = reverseString(str);

console.log("OriginalString:", str);
console.log("Reversed String:", reversed);


//Question 2.Pallindrome Check

function isPallindrome(Str) {
    let newStr= Str.toLowerCase();


let reversedStr= newStr.split('').reverse().join('');

return newStr === reversedStr;
}

let Str= "Madam";
if(isPallindrome(Str)){
    console.log(Str +  "is a Pallindrome.");
}
else{
    console.log(Str +  "is not a Pallindrome.");
}


//Question 3. Factorial of a number

function factorial(n) {
    let result= 1;
    for(let i = 1; i <= n; i++) {
        result =  result*i;
    }
    return result;
}
console.log(factorial(5));

//Question 4. Fibonacci series    f(n)= f[n-1]+ f[n-2]

function fibonacciSeries(n) {
    let sequence = [a=0, b=1];
    for(let i = 2; i<n; i++) {
        let nextNumber = sequence[i-1] + sequence[i-2];
        sequence.push(nextNumber);
    }
    return sequence;
}

console.log("Enter the number of terms:", fibonacciSeries(10));


//Question 5. find maximum of an array


let arr=[4, 7, 3, 2];
function findMax(arr) {
        return Math.max(arr);
        
}

console.log(findMax(arr));


//Question 6. Count Vowels

function countVowels(str) {
    let count = 0;
    let vowels = "aeiou";

    for(let i = 0; i <str.length; i++) {
        if(vowels.includes(str[i])){
            count++;
        }
    }
    return count;
}
console.log(countVowels("Hello World"));

//Question 7. Sum of Digits

function sumOfDigits(num) {
    let sum = 0;
    

    while (num > 0){
        sum += num % 10;
        num = Math.floor(num / 10);

    }
    return sum;
}

console.log(sumOfDigits(121));

console.log(sumOfDigits(234));

//Question 8. Even or Odd

function checkEvenOdd(number) {
    if(number % 2 === 0) {
        console.log(number + "is an Even number.");
    }
    else{
        console.log(number + "is an Odd number.");
    }

}

checkEvenOdd(7);
checkEvenOdd(10);


//Question 9. Check a number is prime ot not

function isPrime(n) {
    if(n <= 1) return false;

    for(let i = 2; i <=Math.sqrt(n); i++) {
        if(n % i === 0) {
            return false;   //not a prime number
        }
    }
    return true;  //prime number
}

console.log(isPrime(6));

console.log(isPrime(7));



//Question 10. Remove Duplicates


let arr1 = [1, 4, 5, 1, 5, 6, 7]
function removeDuplicates(arr1) {
    return [...new Set(arr1)];
}

console.log(removeDuplicates(arr1));
