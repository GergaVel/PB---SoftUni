function fruitsShop(arg1, arg2, arg3) {
    let fruit = arg1;
    let dayOfWeek = arg2;
    let quantity = Number(arg3);

    let price = 0;
    let isValid = true; // Flag to track if input is valid
if(quantity < 0) {
    isValid = false;
} else if (dayOfWeek === "Monday" || dayOfWeek === "Tuesday" || dayOfWeek === "Wednesday" || dayOfWeek === "Thursday" || dayOfWeek === "Friday") {
        switch (fruit) {
            case "banana":
                price = quantity * 2.50;
                break;

            case "apple":
                price = quantity * 1.20;
                break;

            case "orange":
                price = quantity * 0.85;
                break;

            case "grapefruit":
                price = quantity * 1.45;
                break;

            case "kiwi":
                price = quantity * 2.70;
                break;

            case "pineapple":
                price = quantity * 5.50;
                break;

            case "grapes":
                price = quantity * 3.85;
                break;

            default:
                console.log("error");
                isValid = false; // Mark as invalid input
        }

    } else if (dayOfWeek === "Saturday" || dayOfWeek === "Sunday") {
        switch (fruit) {
            case "banana":
                price = quantity * 2.70;
                break;

            case "apple":
                price = quantity * 1.25;
                break;

            case "orange":
                price = quantity * 0.90;
                break;

            case "grapefruit":
                price = quantity * 1.60;
                break;

            case "kiwi":
                price = quantity * 3.00;
                break;

            case "pineapple":
                price = quantity * 5.60;
                break;

            case "grapes":
                price = quantity * 4.20;
                break;

            default:
                console.log("error");
                isValid = false; // Mark as invalid input
        }
    } else {
        console.log("error");
        isValid = false; // Mark as invalid input
    }

    if (isValid) {
        console.log(price.toFixed(2));
    }
}

fruitsShop("apple", "Tuesday", 2);
fruitsShop("orange", "Sunday", 3);
fruitsShop("tomato", "Monday", 0.5);