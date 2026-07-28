class student
{
    static batchName = "SDET_05_01";
    constructor(name,id){
        this.name = name;
        this.id = id;

    }
    showData(){
        console.log(this.name);
        console.log(this.id);
        
    }
    static update_batchName(){
        student.batchName= "SDET_05_02";

    }

}
let student_x = new student1("david", 105);

console.log(student_x.id);
showData.student_x();
