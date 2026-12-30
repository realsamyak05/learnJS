const accountId = 1234;  //can't change later
let accountEmail = "xyz@google.com";
var accountPassword = "123456";
accountCity = "Delhi";


// accountId = 231 // NOT ALLOWED
accountEmail = "abc";
accountPassword = "5420";
accountCity = "Ghaizabad";

let accountState;
// console.log(accountId)
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);