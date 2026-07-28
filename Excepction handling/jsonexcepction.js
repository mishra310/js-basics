function parseJSONSafe(str) {
    try {
        let result = JSON.parse(str);
        return result;
    } catch (err) {
        console.log("Invalid JSON:", err.message);
        return null;
    }
}

let json1 = '{"name":"Shashank","age":26}';

let result1 = parseJSONSafe(json1);

console.log(result1);
