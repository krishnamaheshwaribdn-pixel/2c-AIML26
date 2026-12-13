function isPalindrome(text) {
    const normalized = text.toLowerCase().replace(/\s/g, "");
    const reversed = normalized.split("").reverse().join("");
    return normalized === reversed;
}

console.log("Is 'level' a palindrome?", isPalindrome("level"));
console.log("Is 'hello' a palindrome?", isPalindrome("hello"));
