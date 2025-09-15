function charity(input) {
  let neededMoney = Number(input[0]);
  let index = 1;
  let command = input[index];

  let card = 0;
  let cash = 0;
  let sumCash = 0;
  let sumWithCard = 0;
  let count = 0;
  let totalMoney = 0;

  while (command !== "End") {
    let transaction = Number(command);
    count++;

    if (count % 2 === 0) {
      if (transaction < 10) {
        console.log("Error in transaction!");
      } else {
        console.log("Product sold!");
        sumWithCard += transaction;
        card++;
        totalMoney += transaction;
      }
    } else {
      if (transaction > 100) {
        console.log("Error in transaction!");
      } else {
        console.log("Product sold!");
        sumCash += transaction;
        cash++;
        totalMoney += transaction;
      }
    }

    if (totalMoney >= neededMoney) {
      break; // ✅ just exit loop
    }

    index++;
    command = input[index];
  }

  // ✅ Now check if the goal was reached after loop
  if (totalMoney >= neededMoney) {
    console.log(`Average CS: ${(sumCash / cash).toFixed(2)}`);
    console.log(`Average CC: ${(sumWithCard / card).toFixed(2)}`);
  } else {
    console.log("Failed to collect required money for charity.");
  }
}

charity(["500", "120", "8", "63", "256", "78", "317"]);
