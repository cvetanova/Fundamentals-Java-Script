function foreignLanguages(cuntry) {
    if (cuntry == "England" || cuntry == "USA") {
        console.log(`English`);
    } else if (cuntry == "Spain" || cuntry == "Argetina" || cuntry == "Mexico") {
        console.log(`Spanish`);
    } else {
        console.log(`unknown`);
    }
}
foreignLanguages("USA");