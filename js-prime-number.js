function isPrime(number) {
    if (number < 2) return false;

    for (let divisor = 2; divisor <= Math.sqrt(number); divisor++) {
        if (number % divisor === 0) return false;
    }

    return true;
}

console.log("Is 17 prime?", isPrime(17));
console.log("Is 20 prime?", isPrime(20));
