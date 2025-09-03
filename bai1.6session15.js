let a = [];
let count=0;
for(let i=0;i<10;i++){
    let num=prompt(`please input a number ${i+1}:`);
    if(isNaN(num)||num===null){
        alert(`invalid number`);i--}
        let n = Number(num.trim());
     if(Number.isInteger(n)){
        a.push(n);}}
let X = prompt("please input a number you want to check :");
if(isNaN(X)){
    alert("invalid number,let's input a number.");
}
else{ let X = Number(X.trim());
 if(a.includes(X)){
    alert(`Number ${X} is in the array`);
}
else{
    alert( `Number ${X} is not in the array`);
}
}