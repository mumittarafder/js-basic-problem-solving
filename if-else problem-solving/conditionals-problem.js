// If a friend invites you, then you’ll go to their birthday party.
// But if they don’t invite you, you’ll remove them from your friend list.
// And if the friend does invite you, before going to the party, you’ll check how much money you have in your pocket.
// If you have more than 1000 Taka, you’ll take a gift for the friend. Otherwise, you’ll go empty-handed.


let invite = true;
let balance = 1500;

if(invite === true){
    console.log("I’ll go to their birthday party.");

    if (balance > 1000){
        console.log("I'll take a gift for my friend");
    }
    else{
        console.log("I’ll go empty-handed.");
    }
}
else{
    console.log("I’ll remove them from your friend list.")
}



// You’ve created an app. First, you’ll check if the user’s account is active.
// If it’s active, you’ll check their subscription.
// If it’s premium, you’ll show them the premium features.
// Otherwise, you’ll say, "Check the free version."

let account = false;
let subscription = false;

if (account == true){
    console.log("Your account is active");
    if(subscription == true ){
        console.log("Enjoy the premium content");
    }
    else{
        console.log("Check the free version.");
    }
  
}
else{
    console.log("Create an account. ");
}
