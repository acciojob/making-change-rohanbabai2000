const makeChange = (c) => {
  // your name here
	function makeChange(cents) {
  if (!Number.isInteger(cents) || cents < 0) {
    return "Please enter a non-negative integer amount in cents.";
  }

  const coins = {
    q: 25,
    d: 10,
    n: 5,
    p: 1
  };

  const change = {};

  for (let coin in coins) {
    change[coin] = Math.floor(cents / coins[coin]);
    cents %= coins[coin];
  }

  return change;
}
};

// Do not the change the code below
const c = prompt("Enter c: ");
alert(JSON.stringify(makeChange(c)));
