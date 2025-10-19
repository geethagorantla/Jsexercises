const car={
    brand:"Toyota",
    model:"Corolla",
    year:2020,
    getCarInfo:function(){
        return `${this.brand} ${this.model} (${this.year})`;
    }
}
// console.log(car.getCarInfo());


class Car{
    constructor(brand,model,year){
        this.brand=brand;
        model=model;
        year=year;
    }
    getCarInfo(){
        return `${this.brand} ${this.model} (${this.year})`;
    }
}
// const myCar=new Car("Honda","Civic",2021);
// console.log(myCar.getCarInfo());
// const anotherCar=new Car("Ford","Mustang",2019);
// console.log(anotherCar.getCarInfo());
// const thirdCar=new Car("Chevrolet","Camaro",2022);
// console.log(thirdCar)
// console.log(Object.getPrototypeOf(thirdCar));
// console.log(Car.prototype);
// const fourthCar=new Car("Nissan","Altima",2023);
// console.log(fourthCar);
// const fifthCar=new Car("BMW","X5",2024);
// console.log(fifthCar);
// console.log(fifthCar.getCarInfo());

//oops concepts
//1.Encapsulation
//2.Abstraction
//3.Inheritance
//4.Polymorphism
//5.Classes and Objects
//6.Methods and Properties
//7.Constructors
//8.Prototypes and Prototype Chain
//9.Modularity
//10.Error Handling and Debugging
//11.Best Practices and Design Patterns


// class Animal{
//     constructor(name,species){
//         this.name=name;
//         this.species=species;
//     }
//     makeSound(){
//         return `${this.name} makes a sound.`;
//     }
// }
// class Dog extends Animal{
//     constructor(name,breed){
//         super(name,"Dog");
//         this.breed=breed;
//     }
//     makeSound(){
//         return `${this.name} barks.`;
//     }
// }
// const myDog=new Dog("Buddy","Golden Retriever");
// console.log(myDog.makeSound());
// console.log(myDog);



class User{
    constructor(name,email){
        this.name=name;
        this.email=email
    }
    getUserInfo(){
        return `Name: ${this.name} having this email:${this.email}`
    }
}


class Admin extends User{
    constructor(name,email,role){
       super(name,email)
        this.role=role
    }
   getUserInfo(){
        return `Admin Name: ${this.name} having this email:${this.email}`
    }
    getAdminInfo(){
        return `${this.getUserInfo()} with role: ${this.role}`
    }
}

const admin1=new Admin("geetha","geetha@gmail.com","superadmin");
console.log(admin1,"admin1")
