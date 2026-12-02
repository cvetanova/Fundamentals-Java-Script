function printAndSum(num1,num2){
let sum=0;
let lineNumPrint="";
for(let i=num1; i<=num2;i++){
sum+=i;
if(i===num2){
 lineNumPrint+=i;
}else{
    lineNumPrint+=i+" "
}
}
console.log(lineNumPrint);
}
printAndSum(5, 10 );