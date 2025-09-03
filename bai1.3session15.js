 let a =[];
 for(i=0;i<20;i++)
{let b= +prompt(`Hãy nhập vào số thứ ${i+1}`);
 a.push(b);}
let max= a[0];
let sum = 0;
for(let i=0;i<a.length;i++){
if(a[i]>max){
    max=a[i];
sum= sum+a[i];}}
let avg= sum/a.length;
alert(`số lớn nhất là ${sum} và trung bình cộng là ${avg}`);