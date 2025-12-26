/*  You're opening your own shop. In your shop, if someone purchases more than 3000 Taka, they get a 5% discount, and if they purchase more than 6000 Taka, they get a 15% discount. If a friend comes and buys items worth 4500 Taka, how much will they have to pay?

*/


let itemPrice = 4500;

if (itemPrice >= 3000){
    discount = itemPrice * .05;
    pay = itemPrice - discount;
    console.log(pay);
}
else if (itemPrice >= 6000){
    discount = itemPrice * .15;
    pay = itemPrice - discount;
    console.log(pay);
}

else {
    console.log(itemPrice);
}

