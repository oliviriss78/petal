// Луговська О.О. ПІ-251

const buttons = document.querySelectorAll(".add-to-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

let count = 0;

// Додавання букета до кошика
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".card");
        const name = card.querySelector(".card-title").textContent;
        const price = card.querySelector(".text-primary").textContent;

        if (count === 0) {
            cartItems.innerHTML = "";
        }

        const item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <h3>${name}</h3>
                <p>${price}</p>
            </div>
            <button type="button" class="btn-close"
                    aria-label="Видалити"></button>
        `;

        cartItems.appendChild(item);

        count++;
        cartCount.textContent = count;
        checkoutBtn.disabled = false;

        // Видалення букета з кошика
        item.querySelector(".btn-close").addEventListener("click", function () {
            item.remove();

            count--;
            cartCount.textContent = count;

            if (count === 0) {
                cartItems.innerHTML =
                    '<p class="text-muted">Ваш кошик поки порожній.</p>';

                checkoutBtn.disabled = true;
            }
        });
    });
});

// Перехід до форми замовлення
checkoutBtn.addEventListener("click", function () {
    const panel = document.getElementById("cartPanel");
    const cart = bootstrap.Offcanvas.getInstance(panel);

    cart.hide();

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
});

// Обробка форми замовлення
const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (count === 0) {
        alert("Ваш кошик порожній. Спочатку оберіть букет.");
        return;
    }

    alert("Дякуємо! Ваше замовлення оформлено.");

    orderForm.reset();

    count = 0;
    cartCount.textContent = count;

    cartItems.innerHTML =
        '<p class="text-muted">Ваш кошик поки порожній.</p>';

    checkoutBtn.disabled = true;
});