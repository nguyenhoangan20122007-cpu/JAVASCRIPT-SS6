let userName;
let password;
let passwordCount=0;
let bookNameArray=["Toán", "Văn", "Anh"];
let libraries=["Sách Kỹ Năng", "Truyện Tranh"];
do {
    userName=prompt("Tên đăng nhập:");
    password=prompt("Mật khẩu:");
    if(userName==="admin" && password==="12345"){
        alert("Đăng nhập thành công!");
        break
    }else{
        if(userName!=="admin" && password!=="12345"){
            passwordCount++;
            alert(`Sai tài khoản và mật khẩu! Còn ${3-passwordCount} lần thử.`)
        }else if(password!=="12345"){
            passwordCount++;
            alert(`Sai mật khẩu! Còn ${3-passwordCount} lần thử.`)
        }else if(userName!=="admin"){
            passwordCount++;
            alert(`Sai tài khoản! Còn ${3-passwordCount} lần thử.`)
        }
    }
    if(passwordCount===3){
        alert("Tài khoản đã bị khóa!")
    }
} while (passwordCount<3);

let choice
do {
        choice=+prompt(
`--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN 4.0 ---
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát chương trình
Vui lòng chọn (1-7):`)
        switch (choice) {
            case 1:
                let bookName=prompt("Nhập danh sách tên sách (cách nhau bởi dấu phẩy):");
                bookNameArray=bookNameArray.concat(bookName.split(","));
                console.log(`Đã thêm thành công ${bookNameArray.length-3} cuốn sách mới.`);
                break;
            case 2:
                console.log("--- DANH SÁCH SÁCH HIỆN CÓ ---");
                
                for(let i=0;i<bookNameArray.length;i++){
                    console.log(`${i+1}. ${bookNameArray[i]}`);
                }
                alert("Danh sách đã được in ra console (F12).")
                break;
            case 3:
                let searchBookName=prompt("Nhập tên cuốn sách cần tìm:").trim().toLowerCase();
                let indexBook;
                let flag=1;
                for(let i=0;i<bookNameArray.length;i++){
                    if(bookNameArray[i].trim().toLowerCase()===searchBookName){
                        flag=1;
                        indexBook=i;
                    }else{
                        flag=0;
                    }
                }
                if(flag=1){
                    alert(`
Sách "${searchBookName}" được tìm thấy tại vị trí số ${indexBook} trong mảng.`)
                }else{
                    alert(`
Không tìm thấy sách ${searchBookName} trong kho`)
                }
                break;
            case 4:
                let bookNameNeedNew=prompt("Nhập tên sách cần sửa:");
                    if(bookNameArray.includes(bookNameNeedNew)){
                        let bookNameNew=prompt(`Tìm thấy sách "${bookNameNeedNew}". Nhập tên mới:`);
                        bookNameArray[bookNameArray.indexOf(bookNameNeedNew)]=bookNameNew;
                    }else{
                        alert("Sách không tồn tại để sửa.")
                    }
                    
                break;
            case 5:
                bookNameArray.reverse();
                console.log("--- KỆ SÁCH SAU KHI ĐẢO NGƯỢC ---");
                for(let i=0;i<bookNameArray.length;i++){
                    console.log(`
Vị trí index [${i}]: ${bookNameArray[i]}`);
                alert("Thứ tự trên kệ đã thay đổi. Kiểm tra console.")
                }
                break;
            case 6:
                bookNameArray=bookNameArray.concat(libraries);
                alert("Đã gộp kho sách từ chi nhánh khác thành công.")
                break;
            case 7:
                alert("Hẹn gặp lại!")
                break;
        
            default:
                alert("Lựa chọn không hợp lệ!")
                break;
        }
} while (choice!==7);