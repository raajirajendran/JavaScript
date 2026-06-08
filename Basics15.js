class Employee{
    #salary;
    constructor(empname,salary){
    this.empname=empname
    this.#salary=salary;
}
    getsalary()
    {
console.log(this.#salary)

    }
    incrementsalary(){
        console.log(this.#salary+5000)
    }
}
let emp=new Employee("Dharshana",10000)
emp.getsalary();
emp.incrementsalary();