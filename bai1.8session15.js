let a =prompt("nhập vào dãy số 10 số");
a=a.split(",").map(Number);
check(a,10);
let b =prompt("nhập vào dãy số 10 số");
b=b.split(",").map(Number);
check(b,10);
let c =prompt("nhập vào dãy số 20 số");
c=c.split(",").map(Number);
check(c,20);
c=c.concat(a,b);
console.log(`mảng sau khi gộp ${c}`);
function check(arr,requiredLength){
    if (arr.length<requiredLength){
        alert(`Không hợp lệ,hãy nhập vào dãy có ${requiredLength} chữ số.`);
        
    }
}
