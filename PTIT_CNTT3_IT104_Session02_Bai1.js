function sum(arr) {
  let total = 0;
  for (let num of arr) {
    if (num % 2 === 0) {
      total += num;
    }
  }
  return total;
}