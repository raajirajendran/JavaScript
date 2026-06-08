class Student{
    constructor(name,marks)
    {
        this.name=name;
        this.marks=marks;
    }
    displaydetails(){
        console.log("name="+this.name)
        console.log("marks="+this.marks)
    }
}
let stud=new Student("Dharshana",100)
stud.displaydetails();