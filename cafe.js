// დავიწყოთ კაფის შეკვეთის შექმნა

console.log("Corner Cafe is open")

const cafeName = "Corner Cafe"
const customer = "mariami"
const drink = "americano"
let cupCount = 1
let totalPrice = 5
let isPaid = false

console.log("")

// + ნიშანი
console.log("Customer: " + customer)
console.log("Order: " + cupCount + " x " + drink)
console.log("Total: " + totalPrice + " Gel")
console.log("Paid: " + isPaid)

console.log("")

// ტიპები 
console.log(typeof customer)
console.log(typeof cupCount)
console.log(typeof isPaid)

console.log("")

// temple literal-ის გამოყენება
console.log(`Customer: ${customer}`)
console.log(`Order: ${cupCount} x ${drink}`)
console.log(`Total: ${totalPrice} Gel`)
console.log(`Paid: ${isPaid}`)

// (ბონუსი 1 )
const orderLine = `Order: ${cupCount} x ${drink}`

// შეკვეთის ცვლილება ( +1 ამერიკანო და გადახდა)
cupCount = cupCount + 1 
totalPrice = totalPrice + 5
isPaid = true

console.log("")

console.log("--- After changes ---")
console.log(`Order: ${cupCount} x ${drink}`)
console.log(`Total: ${totalPrice} GEL`)
console.log(`Paid: ${isPaid}`)

console.log("")

// ჩეკი
console.log(`
          ( (
           ) )
        ........
        |      |]
        |      |
         ------   `)
console.log(`=========================`)
console.log(`        ${cafeName}`)
console.log(`=========================`)
console.log(`Customer:  ${customer}`)
console.log(`Order:     ${cupCount} x ${drink}`)
console.log(`Total:     ${totalPrice} GEL`)
console.log(`Paid:      ${isPaid}`)
console.log(`=========================`)
console.log(`    Thank you, ${customer}!`) 

console.log("")

// ბონუსი1 - დაიბეჭდება 1 ჭიქა რადგან ორდერლაინი ცვალებამდე შეიქმნა
console.log(orderLine)

console.log("")

/* ბონუსი 2: რომელი ტიპი? ტელეფონის ნომერი string-ია
მაგიდის ნომერი number-ია.
*/
const phone = "+995 555 12 34 56"
const tableNumber = 4
console.log(typeof phone, typeof tableNumber)