class Student {
    constructor(name, rollNo, marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }

    calculateTotal() {
        return this.marks.reduce((sum, mark) => sum + mark, 0);
    }

    calculateAverage() {
        return this.calculateTotal() / this.marks.length;
    }

    displayGrade() {
        let avg = this.calculateAverage();

        if (avg >= 90)
            console.log("Grade A");
        else if (avg >= 75)
            console.log("Grade B");
        else if (avg >= 60)
            console.log("Grade C");
        else
            console.log("Fail");
    }
}

let s = new Student("Ram", 1, [90, 80, 70]);

console.log(s.calculateTotal());
console.log(s.calculateAverage());

s.displayGrade();