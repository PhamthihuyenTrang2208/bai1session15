let a = [];
let count=0;
for(let i=0;i<10;i++){
    let num=prompt(`Hãy nhập vào phần tử thứ ${i+1}:`);
    let n = Number(num.trim());
    if(isNaN(num)){
        alert(`chương trình kết thúc`);}
    if(Number.isInteger(n)){  
    a.push(n);}
    else{
        alert(`Giá trị nhập vào không hợp lệ.`);i--;
    }}

for(let n of a){
    if(n>=10){
        count++;
        console.log(`Phần tử lớn hơn hoặc bằng 10 là ${n}`);
    }}
    if(count===0){
        console.log(`Không có phần tử nào lớn hơn hoặc bằng 10.`);
    }
    else{
console.log(`có ${count} số lớn hớn hoặc bằng 10.`);}
