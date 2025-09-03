let a = [];
for(let i=0;i<10;i++){
    let num=prompt(`Hãy nhập vào phần tử thứ ${i+1}:`);
    if(num===null){
        alert(`chương trình kết thúc`);}
    let n = Number(num.trim());
    if(Number.isInteger(n)&&a.includes(n)==false){
    a.push(n);}
    else{
        alert(`Giá trị nhập vào không hợp lệ.`);i--;
    }}
    let max=a[0];
    for(let i =0;i<a.length;i++){
        if(a[i]>max){
            max=a[i];
        }}
        alert(`số lớn nhất là ${max}`);
        console.log(max);
        console.log(`Vị trí ${a.indexOf(max)}`);
    