// Give Marlow a little greeting when someone presses the button.
const helloButton = document.querySelector("#hello-button");
const helloMessage = document.querySelector("#hello-message");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Marlow says: mrrp!";
});
