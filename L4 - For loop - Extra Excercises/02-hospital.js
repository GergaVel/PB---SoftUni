function hospital(input) {
    let days = input[0];
    let treatedPatients = 0;
    let untreatedPatients = 0;
    let doctors = 7;

    for (let i = 1; i <= days; i++) {
        let patients = Number(input[i]); //because of this stupid think it was not showing my answer was right!

     
        if (i % 3 === 0 && untreatedPatients > treatedPatients) {
            doctors++;
        }

        if (patients <= doctors) {
            treatedPatients += patients;
        } else {
            treatedPatients += doctors;
            untreatedPatients += (patients - doctors);
        }
    }

    console.log(`Treated patients: ${treatedPatients}.`);
    console.log(`Untreated patients: ${untreatedPatients}.`);
}

hospital([6, 25, 25, 25, 25, 25, 2]);