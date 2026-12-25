// SKIN TEST FUNCTION
const skinForm = document.getElementById("skinTestForm");

if (skinForm) {
    skinForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const q1 = document.querySelector('input[name="q1"]:checked');
        const q2 = document.querySelector('input[name="q2"]:checked');
        const q3 = document.querySelector('input[name="q3"]:checked');

        const result = document.getElementById("skinResult");

        if (!q1 || !q2 || !q3) {
            result.textContent = "Please answer all questions first.";
            return;
        }

        const answers = [q1.value, q2.value, q3.value];

        const scores = {
            oily: 0,
            dry: 0,
            normal: 0,
            combination: 0
        };

        answers.forEach(function(answer) {
            scores[answer]++;
        });

        let skinType = "normal";
        let highestScore = 0;

        for (let type in scores) {
            if (scores[type] > highestScore) {
                highestScore = scores[type];
                skinType = type;
            }
        }

        const descriptions = {
            oily: "Your skin may be Oily. Look for lightweight skincare products.",
            dry: "Your skin may be Dry. Look for moisturizing skincare products.",
            normal: "Your skin may be Normal. Maintain a balanced skincare routine.",
            combination: "Your skin may be Combination. Look for suitable products."
        };

        localStorage.setItem("skinType", skinType);

        result.innerHTML = `
            <h2>Your Skin Type: ${skinType.toUpperCase()}</h2>
            <p>${descriptions[skinType]}</p>
            <br>
            <a href="recommendations.html" class="main-btn">
                View My Recommendations
            </a>
        `;
    });
}


// LOAD PERSONALIZED RECOMMENDATIONS

const recommendationTitle = document.getElementById("recommendationTitle");
const recommendationMessage = document.getElementById("recommendationMessage");

if (recommendationTitle && recommendationMessage) {

    const savedSkinType = localStorage.getItem("skinType");

    if (savedSkinType) {
        recommendationTitle.textContent =
            "Recommendations For " + savedSkinType.toUpperCase() + " Skin";

        recommendationMessage.textContent =
            "Here are some products selected for your skin type.";
    } else {
        recommendationTitle.textContent = "Discover Your Skin Type";
        recommendationMessage.textContent =
            "Please take the skin test first to get personalized recommendations.";
    }
}


// PERSONALIZED PRODUCTS
    const products = {
    oily: [
        {
            name: "Oil-Free Foaming Cleanser",
            description: "Gentle cleanser for oily skin.",
            price: "$15",
            image: "gentle cleanser2.jpg"
        },
        {
            name: "Oil-Free Gel Moisturizer",
            description: "Lightweight gel hydration.",
            price: "$20",
            image: "Moisturizer2.jpg"
        },
        {
            name: "Lightweight Sunscreen SPF 30+",
            description: "Light broad-spectrum sun protection.",
            price: "$18",
            image: "sunscrean2.jpg"
        }
    ],

    dry: [
        {
            name: "Hydrating Cream Cleanser",
            description: "Gentle cleansing without over-drying.",
            price: "$16",
            image: "gentle cleanser.jpg"
        },
        {
            name: "Ceramide Moisturizing Cream",
            description: "Helps support the skin barrier.",
            price: "$22",
            image: "Moisturizer.jpg"
        },
        {
            name: "Hydrating Sunscreen SPF 30+",
            description: "Broad-spectrum daily sun protection.",
            price: "$19",
            image: "sunscrean.jpg"
        }
    ],

    normal: [
        {
            name: "Daily Gentle Cleanser",
            description: "Gentle everyday cleansing.",
            price: "$15",
            image: "gentle cleanser3.jpg"
        },
        {
            name: "Daily Hydrating Lotion",
            description: "Light daily hydration.",
            price: "$20",
            image: "Moisturizer3.jpg"
        },
        {
            name: "Daily Sunscreen SPF 30+",
            description: "Broad-spectrum sun protection.",
            price: "$18",
            image: "sunscrean2.jpg"
        }
    ],

    combination: [
        {
            name: "Balancing Foaming Cleanser",
            description: "Gentle cleansing for combination skin.",
            price: "$16",
            image: "gentle cleanser4.jpg"
        },
        {
            name: "Balancing Daily Moisturizer",
            description: "Lightweight everyday hydration.",
            price: "$21",
            image: "Moisturizer4.jpg"
        },
        {
            name: "Light Fluid Sunscreen SPF 30+",
            description: "Light broad-spectrum sun protection.",
            price: "$19",
            image: "sunscrean4.jpg"
        }
    ]
};

const recommendationGrid = document.getElementById("recommendGrid");
const savedSkinType = localStorage.getItem("skinType");

if (recommendationGrid) {
    if (savedSkinType && products[savedSkinType]) {
        recommendationGrid.innerHTML = products[savedSkinType]
            .map(function(product) {
                return `
                    <div class="recommend-card">
                        <div class="recommend-image">
                            <img src="images/${product.image}"
                                 alt="${product.name}">
                        </div>

                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <span>${product.price}</span>

                        <button class="add-cart-btn"
                            data-name="${product.name}"
                            data-price="${Number(product.price.replace("$", ""))}">
                            Add to Cart
                        </button>
                    </div>
                `;
            }).join("");
    }
}


// MY ROUTINE SAVE FUNCTION

const routineChecks = document.querySelectorAll(".routine-check");

if (routineChecks.length > 0) {

    routineChecks.forEach(function(check, index) {

        const savedState = localStorage.getItem("routine_" + index);

        if (savedState === "true") {
            check.checked = true;
        }

        check.addEventListener("change", function() {
            localStorage.setItem("routine_" + index, check.checked);
            updateRoutineProgress();
        });

    });

}


// ROUTINE PROGRESS FUNCTION

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function updateRoutineProgress() {

    if (routineChecks.length > 0 && progressText && progressFill) {

        let completed = 0;

        routineChecks.forEach(function(check) {
            if (check.checked) {
                completed++;
            }
        });

        const percentage = Math.round(
            (completed / routineChecks.length) * 100
        );

        progressText.textContent = percentage + "% Completed";
        progressFill.style.width = percentage + "%";
    }
}

updateRoutineProgress();


// SHOPPING CART

document.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart-btn");

    if (!button) {
        return;
    }

    const product = {
        name: button.dataset.name,
        price: Number(button.dataset.price)
    };

    let cart = JSON.parse(localStorage.getItem("glowCart")) || [];

    cart.push(product);

    localStorage.setItem("glowCart", JSON.stringify(cart));

    alert(product.name + " added to cart!");

});


// DISPLAY CART PRODUCTS

const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");

function renderCart() {

    if (!cartItemsContainer || !cartTotalElement) {
        return;
    }

    const cart = JSON.parse(localStorage.getItem("glowCart")) || [];

    if (cart.length === 0) {
        cartItemsContainer.innerHTML =
            '<p class="empty-cart">Your cart is currently empty.</p>';

        cartTotalElement.textContent = "$0.00";
        return;
    }

    cartItemsContainer.innerHTML = cart.map(function(item, index) {
        return `
            <div class="cart-product">
                <div>
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)}</p>
                </div>

                <button class="remove-cart-btn" data-index="${index}">
                    Remove
                </button>
            </div>
        `;
    }).join("");

    const total = cart.reduce(function(sum, item) {
        return sum + item.price;
    }, 0);

    cartTotalElement.textContent = "$" + total.toFixed(2);

    document.querySelectorAll(".remove-cart-btn").forEach(function(button) {

        button.addEventListener("click", function() {

            let currentCart =
                JSON.parse(localStorage.getItem("glowCart")) || [];

            currentCart.splice(Number(button.dataset.index), 1);

            localStorage.setItem("glowCart", JSON.stringify(currentCart));

            renderCart();
        });

    });
}

renderCart();


// CONTACT FORM FUNCTION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value;

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();

    });

}
/*payment */
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
  
    const cart = JSON.parse(localStorage.getItem("glowCart")) || [];

    const paymentItems = document.getElementById("paymentItems");
    const paymentTotal = document.getElementById("paymentTotal");

    function displayOrder() {

        if (cart.length === 0) {
            paymentItems.textContent = "Your cart is empty.";
            paymentTotal.textContent = "$0.00";
            return;
        }

      paymentItems.innerHTML = cart.map(item => `
    <p>${item.name} - $${Number(item.price).toFixed(2)}</p>
       `).join("");

        const total = cart.reduce(
            (sum, item) => sum + Number(item.price), 0
        );

        paymentTotal.textContent = "$" + total.toFixed(2);
    }

    displayOrder();

    const paymentMethods = document.querySelectorAll(
        'input[name="payment"]'
    );

    function updatePaymentFields() {

        const selected = document.querySelector(
            'input[name="payment"]:checked'
        )?.value;

        document.getElementById("cardFields").hidden =
            selected !== "Visa / Mastercard";

        document.getElementById("vodafoneFields").hidden =
            selected !== "Vodafone Cash";

        document.getElementById("cashFields").hidden =
            selected !== "Cash on Delivery";

        document.getElementById("cardName").required =
            selected === "Visa / Mastercard";

        document.getElementById("cardNumber").required =
            selected === "Visa / Mastercard";

        document.getElementById("cardExpiry").required =
            selected === "Visa / Mastercard";

        document.getElementById("cardCvv").required =
            selected === "Visa / Mastercard";

        document.getElementById("walletNumber").required =
            selected === "Vodafone Cash";
    }

    paymentMethods.forEach(method => {
        method.addEventListener("change", updatePaymentFields);
    });

    document.getElementById("checkoutForm").addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const paymentMethod = document.querySelector(
            'input[name="payment"]:checked'
        ).value;

        if (paymentMethod === "Vodafone Cash") {
            const phone = document.getElementById("walletNumber").value.trim();

            if (!/^01[0125][0-9]{8}$/.test(phone)) {
                alert("Please enter a valid Egyptian mobile number.");
                return;
            }
        }

        const total = cart.reduce(
            (sum, item) => sum + Number(item.price), 0
        );

        const order = {
            customer: {
                name: document.getElementById("customerName").value.trim(),
                email: document.getElementById("customerEmail").value.trim(),
                phone: document.getElementById("customerPhone").value.trim(),
                governorate: document.getElementById("governorate").value.trim(),
                city: document.getElementById("city").value.trim(),
                address: document.getElementById("customerAddress").value.trim(),
                notes: document.getElementById("notes").value.trim()
            },

            products: cart,
            total: total,
            paymentMethod: paymentMethod,
            orderDate: new Date().toLocaleString()
        };

        let orders = JSON.parse(localStorage.getItem("glowOrders")) || [];

        orders.push(order);

        localStorage.setItem("glowOrders", JSON.stringify(orders));

        alert(
            "Thank you " + order.customer.name +
            "! Your order has been received successfully."
        );

        localStorage.removeItem("glowCart");

        window.location.href = "order-confirmation.html";
    });
}
/*0rder confirmation*/
const confirmationPage = document.querySelector(".confirmation-page");

if (confirmationPage) {
    const orders = JSON.parse(localStorage.getItem("glowOrders")) || [];

    const customerDetails = document.getElementById("customerDetails");
    const orderProducts = document.getElementById("orderProducts");

    if (orders.length === 0) {
        customerDetails.textContent = "No order information found.";
    } else {
        const order = orders[orders.length - 1];
        const customer = order.customer;

        customerDetails.innerHTML = `
            <p>Name: ${customer.name}</p>
            <p>Email: ${customer.email}</p>
            <p>Phone: ${customer.phone}</p>
            <p>Governorate: ${customer.governorate}</p>
            <p>City: ${customer.city}</p>
            <p>Address: ${customer.address}</p>
            <p>Notes: ${customer.notes || "None"}</p>
        `;

        orderProducts.innerHTML = order.products.map(item => `
            <p>${item.name} - $${Number(item.price).toFixed(2)}</p>
        `).join("");

        document.getElementById("orderTotal").textContent =
            "$" + Number(order.total).toFixed(2);

        document.getElementById("orderPayment").textContent =
            order.paymentMethod;

        document.getElementById("orderDate").textContent =
            order.orderDate;
    }
}