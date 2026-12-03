// TODO: Create a function that validates user input
function validateUserInput(input) {
  try {
    if (typeof input !== "string") {
      throw new TypeError("Input must be a string.");
    }

    const trimmed = input.trim();
    if (trimmed.length === 0) {
      throw new Error("Input cannot be empty or whitespace only.");
    }

    if (trimmed.length < 3) {
      throw new RangeError("Input must be at least 3 characters long.");
    }

    return { valid: true, value: trimmed };
  } catch (error) {
    console.error(`[${error.name}] ${error.message}`);
    return { valid: false, error: error.message };
  }
}

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes(scenario) {
  try {
    switch (scenario) {
      case "type": {
        const num = 42;
        num.toUpperCase();
        break;
      }
      case "reference": {
        console.log(undeclaredVariable);
        break;
      }
      case "range": {
        const arr = new Array(-1);
        return arr;
      }
      case "custom": {
        const customError = new Error("Custom business rule failed.");
        customError.name = "ValidationFailedError";
        customError.code = "ERR_CUSTOM_400";
        throw customError;
      }
      default:
        return "No error triggered. Try 'type', 'reference', 'range', or 'custom'.";
    }
  } catch (err) {
    if (err instanceof TypeError) {
      console.log("Caught a TypeError:", err.message);
    } else if (err instanceof ReferenceError) {
      console.log("Caught a ReferenceError:", err.message);
    } else if (err instanceof RangeError) {
      console.log("Caught a RangeError:", err.message);
    } else {
      console.log(
        `Caught a ${err.name}:`,
        err.message,
        err.code ? `(Code: ${err.code})` : ""
      );
    }
    return null;
  } finally {
    console.log(`Finished error check for scenario: "${scenario}"`);
  }
}

// TODO: Create a collection of helper functions for string manipulation
const stringHelpers = {
  capitalizeWords(str) {
    if (typeof str !== "string") {
      throw new TypeError("capitalizeWords expects a string.");
    }
    return str
      .trim()
      .split(/\s+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  },

  reverseString(str) {
    if (typeof str !== "string") {
      throw new TypeError("reverseString expects a string.");
    }
    return str.split("").reverse().join("");
  },

  countVowels(str) {
    if (typeof str !== "string") {
      throw new TypeError("countVowels expects a string.");
    }
    const matches = str.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
  },

  toSlug(str) {
    if (typeof str !== "string") {
      throw new TypeError("toSlug expects a string.");
    }
    return str
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
  },
};

// TODO: Create helper functions for array operations
const arrayHelpers = {
  getUnique(arr) {
    if (!Array.isArray(arr)) {
      throw new TypeError("getUnique expects an array.");
    }
    return [...new Set(arr)];
  },

  getAverage(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) {
      throw new Error("getAverage expects a non-empty array.");
    }
    if (!numbers.every((n) => typeof n === "number" && !Number.isNaN(n))) {
      throw new TypeError("getAverage expects all elements to be valid numbers.");
    }
    const sum = numbers.reduce((acc, val) => acc + val, 0);
    return sum / numbers.length;
  },

  chunkArray(arr, size) {
    if (!Array.isArray(arr)) {
      throw new TypeError("chunkArray expects an array.");
    }
    if (typeof size !== "number" || size <= 0) {
      throw new RangeError("Chunk size must be a positive number.");
    }
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },

  sortNumbers(numbers, ascending = true) {
    if (!Array.isArray(numbers)) {
      throw new TypeError("sortNumbers expects an array.");
    }
    return [...numbers].sort((a, b) => (ascending ? a - b : b - a));
  },
};

// Console Output
console.log("--- 1. Input Validation ---");
console.log(validateUserInput("  Tashreeq  "));
console.log(validateUserInput("   "));
console.log(validateUserInput(123));

console.log("\n--- 2. Error Types ---");
demonstrateErrorTypes("type");
demonstrateErrorTypes("reference");
demonstrateErrorTypes("range");
demonstrateErrorTypes("custom");

console.log("\n--- 3. String Helpers ---");
console.log(stringHelpers.capitalizeWords("Hello World from Javascript"));
console.log(stringHelpers.reverseString("JavaScript"));
console.log(stringHelpers.countVowels("Error Handling"));
console.log(stringHelpers.toSlug("Module 1: Exercise 4!"));

console.log("\n--- 4. Array Helpers ---");
console.log(arrayHelpers.getUnique([1, 2, 2, 3, 4, 4, 5]));
console.log(arrayHelpers.getAverage([10, 20, 30, 40]));
console.log(arrayHelpers.chunkArray(["a", "b", "c", "d", "e"], 2));
console.log(arrayHelpers.sortNumbers([40, 5, 100, 12], true));