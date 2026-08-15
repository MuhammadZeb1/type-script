var chai = "ali";
// chai = 1000
function add(a, b, sum) {
    if (sum !== "add" && sum !== "ad") {
        throw new Error("sum should be either 'add' or 'ad'");
    }
    if (sum === "add") {
        console.log(a + b);
    }
    return a + b;
}
console.log(add(23, 4, "ad"));
