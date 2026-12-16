function calculateCapacity() {

    // Read values entered by the user
    const length = parseFloat(document.getElementById("length").value);
    const breadth = parseFloat(document.getElementById("breadth").value);
    const height = parseFloat(document.getElementById("height").value);

    // Read the selected measurement unit
    const unit = document.getElementById("unit").value;

    // Validate the input values
    if (!Number.isFinite(length) || !Number.isFinite(breadth) ||
        !Number.isFinite(height) ||
        length <= 0 || breadth <= 0 || height <= 0) {

        document.getElementById("result").textContent =
            "Please enter all dimensions";

        return;
    }

    let volumeLitres = 0;

    // Convert the calculated volume into litres
    if (unit === "ft") {
        volumeLitres = length * breadth * height * 28.3168;
    }
    else if (unit === "in") {
        volumeLitres = length * breadth * height * 0.016387064;
    }
    else if (unit === "cm") {
        volumeLitres = length * breadth * height / 1000;
    }

    // Display the result
    document.getElementById("result").textContent =
        "Capacity: " + volumeLitres.toFixed(2) + " Litres";
}

function resetCalculator() {
  document.getElementById("length").value = "";
  document.getElementById("breadth").value = "";
  document.getElementById("height").value = "";

  document.getElementById("unit").value = "ft";

  document.getElementById("result").textContent = "Capacity: 0 Litres";
}


// Register the service worker
if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function(registration) {

                console.log(
                    "Service Worker registered successfully:",
                    registration.scope
                );

            })

            .catch(function(error) {

                console.log(
                    "Service Worker registration failed:",
                    error
                );

            });

    });

}

