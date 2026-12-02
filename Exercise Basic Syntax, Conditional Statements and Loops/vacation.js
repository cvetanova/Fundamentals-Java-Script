function vacation(numGroup, groupType, day) {
    let price = 0;
    if (groupType == "Students") {
        if (day == "Friday") {
            price = 8.45 * numGroup;
        } else if (day == "Saturday") {
            price = 9.80 * numGroup;
        } else if (day == "Sunday") {
            price = 10.46 * numGroup;
        }
        if (numGroup >= 30) {
            price = price - (price * 0.15);
        }
    } else if (groupType == "Business") {
        if (numGroup >= 100) {
            if (day == "Friday") {
                price = (numGroup - 10) * 10.90;
            } else if (day == "Saturday") {
                price = (numGroup - 10) * 15.60;
            } else if (day == "Sunday") {
                price = (numGroup - 10) * 16;
            }
        } else {
            if (day == "Friday") {
                price = 10.90 * numGroup;
            } else if (day == "Saturday") {
                price = 15.60 * numGroup;
            } else if (day == "Sunday") {
                price = 16 * numGroup;
            }
        }
    } else if (groupType == "Regular") {
        if (day == "Friday") {
            price = 15 * numGroup;
        } else if (day == "Saturday") {
            price = 20 * numGroup;
        } else if (day == "Sunday") {
            price = 22.50 * numGroup;
        }
        if (numGroup >= 10 && numGroup <= 20) {
            price = price - (price * 0.05);
        }
    }
    console.log(`Total price: ${price.toFixed(2)}`);
}
vacation(30, "Students", "Sunday");