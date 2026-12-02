function triangleOfNumbers(num) {
    let printline = "";
    for (let i = 1; i <= num; i++) {
        for (let j = 1; j <= i; j++) {
            printline += i;
        }
        console.log(printline);
        printline = "";
    }
}
triangleOfNumbers(6);