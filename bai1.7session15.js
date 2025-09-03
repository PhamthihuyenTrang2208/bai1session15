let a = [];
let count=0;
for(let i=0;i<10;i++){
    let num=prompt(`Hãy nhập vào số thứ ${i+1}:`);
    if(isNaN(num)||num===null){
        alert(`invalid number`);i--}
        let n = Number(num.trim());
     if(Number.isInteger(n)){
        a.push(n);}}
a.sort((n1,n2) => n2 - n1);
console.log(a);