// Rental cost calculator
// Developed with assistance from ChatGPT

// Retrieve the calculator elements
const rentalPackage = document.getElementById("package");
const rentalQuantity = document.getElementById("quantity");
const rentalTotal = document.getElementById("total");

// Calculate and display the estimated rental cost
function calculateTotal() {
    const price = Number(rentalPackage.value);
    const quantity = Number(rentalQuantity.value);

    // Ensure the quantity is a valid positive whole number
    if (!Number.isInteger(quantity) || quantity < 1) {
        rentalTotal.textContent = "Enter a valid quantity.";
        return;
    }

    const total = price * quantity;
    rentalTotal.textContent = "$" + total.toFixed(2);
}

// Recalculate whenever the customer changes their selection
rentalPackage.addEventListener("change", calculateTotal);
rentalQuantity.addEventListener("input", calculateTotal);

// Display the initial rental cost
calculateTotal();