function nameIsm(ism) {
  console.log(ism + " Salom ");
}
nameIsm("Ahmad");

// 2

function personInfo(age, weight) {
  if (age < 24 && weight <= 75) {
    console.log("Bu yoshda vazni yaxshi hisoblanadi");
  } else if (age <= 30 && weight <= 85) {
    console.log("Bu yoshda vazni yaxshi hisoblanadi");
  } else if (age <= 70 && weight <= 65) {
    console.log("Bu yoshda vazni yaxshi hisoblanadi");
  } else {
    console.log("Biroz ozish kere, chunki soglom hisoblanmaydi");
  }
}

personInfo(18, 70);
personInfo(27, 100);
personInfo(63, 55);

// 3

const bank = {
  balance: 0,

  deposit(summa) {
    this.balance += summa;
    return this.balance;
  },

  withdraw(summa) {
    this.balance -= summa;
    return this.balance;
  },

  checkBalance() {
    return this.balance;
  },
};

console.log(bank.deposit(50000));
console.log(bank.withdraw(23000));
console.log(bank.checkBalance());

// 4

function Animal(name, age) {
  this.name = name;
  this.age = age;

}

const animal2 = new Animal("tiger", 23);

console.log(animal2);

// 5

class hayvonlar{
    constructor(name, age){
        this.name = name
        this,age = age
    }
    gapir(){
        console.log(this.name + " ovoz chiqaradi ");
        
    }
}