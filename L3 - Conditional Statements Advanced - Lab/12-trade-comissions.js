function tradeComissions(city, sales) {

    let isValid = true;
    let comission = 0;

    // Check if sales are invalid (less than 0)
    if (sales < 0) {
        console.log("error");
        isValid = false;
    }

    // Proceed only if sales are valid
    if (isValid) {
        switch (city) {
            case "Sofia":
                if (sales <= 500) {
                    comission = sales * 0.05;
                } else if (sales <= 1000) {
                    comission = sales * 0.07;
                } else if (sales <= 10000) {
                    comission = sales * 0.08;
                } else if (sales > 10000) {
                    comission = sales * 0.12;
                }
                break;

            case "Varna":
                if (sales <= 500) {
                    comission = sales * 0.045;
                } else if (sales <= 1000) {
                    comission = sales * 0.075;
                } else if (sales <= 10000) {
                    comission = sales * 0.10;
                } else if (sales > 10000) {
                    comission = sales * 0.13;
                }
                break;

            case "Plovdiv":
                if (sales <= 500) {
                    comission = sales * 0.055;
                } else if (sales <= 1000) {
                    comission = sales * 0.08;
                } else if (sales <= 10000) {
                    comission = sales * 0.12;
                } else if (sales > 10000) {
                    comission = sales * 0.145;
                }
                break;

            default:
                console.log("error");
                isValid = false;
                break;
        }

        // Log the comission only if everything is valid
        if (isValid) {
            console.log(comission.toFixed(2));
        }
    }
}

tradeComissions("Sofia", 1500); // Valid input
tradeComissions("Plovdiv", 499.90); // Valid input
tradeComissions("Varna", 3874.50); // Valid input
tradeComissions("Kaspichan", -50); // Invalid case: "error"