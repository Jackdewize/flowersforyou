onload = () => {
    document.body.classList.remove("container");
  };
/* =====================================
   BIRTHDAY TYPEWRITER ANIMATION
===================================== */

window.addEventListener("load", function () {

    const message = "Happy 19th Birthday Crystal Kim";

    const textElement = document.getElementById("birthdayText");
    const messageContainer = document.querySelector(".birthday-message");

    let index = 0;

    // Wait for the tulips to bloom
    setTimeout(function () {

        messageContainer.classList.add("show");

        // Display one letter at a time
        function typeLetter() {

            if (index < message.length) {

                textElement.textContent += message.charAt(index);

                index++;

                setTimeout(typeLetter, 120);

            } else {

                // Stop blinking cursor after typing
                textElement.classList.add("typing-complete");

            }
        }

        typeLetter();

    }, 6500);

});
