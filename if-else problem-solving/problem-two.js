// You're running a restaurant where children under 12 eat for free, and people over 60 get a 50% discount. Everyone else has to pay the full price.



let age = 61;
let price = 1000;

if (age <= 12){
    price = 0;
    console.log(price);
}
else if(age > 60){
    discount = price * .50;
    pay = price - discount;
    console.log(pay);
}
else{
    console.log(price);
}




