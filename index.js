//You’re building a system for different types of accounts in a banking app.
//Every account should inherit these default properties:
let account = {
  balance: 0,
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },
  withdraw(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
      return this.balance;
    } else {
      return "Insufficient funds!";
    }
  },
};
//When you pass the second argument to Object.create(), 
// you’re basically using descriptors to define the properties of the new object:
const savingsAccount = Object.create(account, {
  interestRate: {
    value: 0.05,   // 5% interest
    writable: true,   // allow changing interest later if needed
    enumerable: true
  },
  addInterest: {
    value: function () {
      this.balance = this.balance + this.balance * this.interestRate;
      return this.balance;
    },
    enumerable: true
  }
});
//console.log(savingsAccount.deposit(1000))
//console.log(savingsAccount.addInterest());
//The Four Key Property Descriptors
// value → The actual value of the property.
// writable → If true, you can change the value. 
// If false, the property is read-only.
// enumerable → If true, the property will show up in loops
//  (for...in, Object.keys). If false, it stays hidden.
// configurable → If true, you can delete the property or
//  change its descriptors later. If false, you’re stuck with it.

const currentAccount=Object.create(account,{
    overdraftLimit:{
        value:1000,
         writable: true,  
    enumerable: true
    },
    withdraw:{
         value: function (amount) {
         if (this.balance + this.overdraftLimit >= amount) {
        this.balance -= amount;
        return this.balance;
      } else {
        return "Exceeded overdraft limit!";
      }
    },
     enumerable: true
    }
})

console.log(currentAccount.withdraw(1500)); // can go negative up to overdraft limit