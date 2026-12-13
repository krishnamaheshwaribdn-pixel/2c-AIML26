function getFibonacci(count) {
    const sequence = [0, 1];

    while (sequence.length < count) {
        const next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        sequence.push(next);
    }

    return sequence.slice(0, count);
}

console.log("Fibonacci sequence:", getFibonacci(10));
