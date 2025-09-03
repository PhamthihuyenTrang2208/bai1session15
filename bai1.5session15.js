let b = [];
let a =prompt("nhập vào dãy số muốn kiểm tra");
b=a.split(",").map(Number);
let count=0;
for(let i=0;i<b.length;i++){
   if(isNaN(b[i])){
    alert("dãy số không hợp lệ.");
    break;} 
    if(b[i]<0){
        count++;    
}}
if(count>0){
    console.log(`có ${count} số nguyên âm trong dãy`);}
    else{
        console.log(`không có số nguyên âm nào.`);
    }