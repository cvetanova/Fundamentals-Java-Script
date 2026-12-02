function sumOfOddNumbers(n) {
    let counter = 0;
    let sum = 0;
    let num=1;
    while (counter!==n) {
        if (num% 2 !== 0) {
            counter++;
            sum += num;
            console.log(num);
        }
        num++;
    }
    console.log(`Sum: ${sum}`);
}
sumOfOddNumbers(5);