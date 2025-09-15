function readText (input) {
    let index = 0;

    while(true) {
        let text = input[index]; // last row can also be here

        if (text == "Stop"){
            break;
        }

        console.log(text);
        index++        
    }
}

readText(["Nakov","SoftUni","Sofia","Bulgaria","SomeText","Stop","AfterStop","Europe","HelloWorld"])