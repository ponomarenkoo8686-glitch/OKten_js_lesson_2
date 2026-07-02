// Завдання 1: Сонячно і тепло.
let is_sunny = true;
let is_warm = false;

let can_walk = is_sunny && is_warm;
console.log("Чи можна йти гуляти " + can_walk);

let can_wear_tshirt = is_sunny || is_warm;
console.log("Чи можна одягнути футболку " + can_wear_tshirt);


// Завдання 2: Тип дня тижня
function getDayType(day) {
    switch (day) {
        case "Понеділок":
        case "Вівторок":
        case "Середа":
        case "Четвер":
        case "П'ятниця":
            return "Робочий день";

        case "Субота":
        case "Неділя":
            return "Вихідний день";

        default:
            return "Невірна назва дня";
    }
}
console.log(getDayType("Субота"))