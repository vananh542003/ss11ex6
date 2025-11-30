
let a = Number(prompt("moi bn nhap vao so a "));
let b = Number(prompt("Mời bạn nhập vào số b"));


let pheptinh = prompt("Mời bạn nhập vào các phép tính (+, -, *, /)");


let ketqua;

if (pheptinh === "+") {
    ketqua = a + b;
} else if (pheptinh === "-") {
    ketqua = a - b;
} else if (pheptinh === "*") {
    ketqua = a * b;
} else if (pheptinh === "/") {
    if (b === 0) {
        ketqua = "Không thể chia cho 0 ";
    } else {
        ketqua = a / b;
    }
} else {
    ketqua = "Phép tính không hợp lệ á!";
}


alert(`
KẾT QUẢ 
${a} ${pheptinh} ${b} = ${ketqua}
`)