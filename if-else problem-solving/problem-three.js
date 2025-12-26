// If someone's bank account balance is less than 1000 Taka, you’ll say, "Deposit some money."
// If it's between 1000 and 5000, you’ll say, "Enjoy life freely."
// And if it's more than 5000, you’ll say, "You're rich, marry me."


let balance = 2000;

if(balance <= 1000){
    console.log("Deposit some money.");
}
else if (balance >= 1000 && balance < 5000){
    console.log("Enjoy life freely.");

}
else{
    console.log("You're rich, marry me.");

}