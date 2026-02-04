const employees = [
    {id:"1", fullName: "MCK", baseSalary : "3600", workDays: 22, department : "IT"},
        {id:"2", fullName: "Tài", baseSalary : "7200", workDays: 29, department : "Sales"},
] 

function createEmployee(){
     let newId = prompt("nhập ID:")
  
    let checkId = employees.some(emp => emp.id === newId)
    if(newId === "" && checkId){
        console.log("id chưa hợp lệ"); 
        return;
    }
    let enterFullName = prompt("nhập tên:")
    let enterBaseSalary  = prompt("nhập lương cơ bản")
    let enterWorkDays  = prompt("nhập số ngày công")
    let enterdepartment = prompt("Nhập Phòng ban:")
    if(enterBaseSalary === "" || enterFullName === "" || enterWorkDays === ""||  enterdepartment === ""){
        console.log("thông tin không hợp lệ");
        return;
    }
    let newEmployee = {
    id : newId,
    fullName : enterFullName,
    baseSalary : enterBaseSalary,
    workDays : enterWorkDays,
    department : enterdepartment
    }
    employees.push(newEmployee);
    console.log("đã thêm nhân viên thành công");

}

function showAllEmployees(){
 const listEmployees = employees.map(emp =>{
    let netSalary = emp.baseSalary*emp.workDays/26
    return { 
        ...emp, netSalary
    }
 })
 if(listEmployees == null){
    console.log("không có danh sách");
    return
 }
 listEmployees.forEach(emp => alert(emp.fullName))


}
function filterEmployee(){
    const listEmployees = employees.filter(emp => emp.workDays >= 26)
    if(listEmployees.length == 0){
        console.log("không có nhân viên nào làm trên 26 ngày");
        return;
    }
    console.log(listEmployees);
}
function findIdEmployee(){
    let inputId = prompt("nhập ID:")
    let index = employees.findIndex(emp => emp.id === inputId)
if(index == -1){
    console.log("ID không hợp hoặc không tồn tại");
    return ;
}
    return index
}

function updateEmployee(){
    let index = findIdEmployee();
    let newSalary =  prompt("nhập lương muốn thay đổi")
    if(newSalary == "" || newSalary < 0 || isNaN(newSalary)){
        console.log("lương không hợp lệ");
        return;
    }
    employees[index].baseSalary = newSalary

}
function deleteEmployee(){
      let index = findIdEmployee();
      if(employees[index] == null){
        console.log("không tồn tại nhân viên");
        return;
      }
    employees.splice(index,1)
    console.log(`đã xóa nhân viên`);


}

const checkCompliance  = () => {
    let result = employees.some(emp => { return emp.workDays < 0 || emp.workDays > 31})
    if(result){
                console.log(`Co nguoi vi pham noi quy`);

    }else{
                console.log(`Khong co ai vi pham noi quy`);

        
    }

    result = employees.every(emp => { emp.department === "IT"})
    if(result){
        console.log(`Tat ca dieu la nhan vien IT`);
    }else{
        console.log(`Co mot so nguoi khong phai la nhan vien IT`);
        
    }
}

function Payroll () {
    let total = employees.reduce ((sum, emp) => {
        return sum + emp.baseSalary * emp.workDays /26;
    },0 );

    alert ("Tong quy luong: " + total.toFixed(0) );
}


const formatData = () => {
    const formatEmployees = employees.map( (employee) => {
        return `${employee.department.toUpperCase()} - DEPT`
    })

}

function main(){
let isRunning = true
while(isRunning){
choice = Number(prompt(`1. Onboard New Employee (Thêm mới).
2. View All Staff (Xem danh sách).
3. Filter High Performers (Lọc nhân viên xuất sắc).
4. Edit Salary Information (Cập nhật lương).
5. Fire Employee (Xóa nhân sự).
6. Compliance Check (Kiểm tra tuân thủ)
7. Payroll Calculation (Tính tổng quỹ lương)
8. Data Formatting (Chuẩn hóa dữ liệu)
0. thoát`));
switch(choice){
    case 1 : 
    createEmployee();
    break
    case 2 : 
    showAllEmployees()
    break
    case 3 : 
    filterEmployee()
    break
    case 4: 
    updateEmployee()
    break;
    case 5: 
    deleteEmployee()
     case 6: 
     checkCompliance()
     break
     case 7: 
    Payroll()
    break;
    case 8:
        formatData();
        break;
    case 0: 
     isRunning = false
     break
    default:
        alert("khong hop le")
        break




}

}
}
main()