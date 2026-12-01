// Set each URL to the verified BIDA listing when it is available.
const stores = {
  google: { name: "Google Play", url: "" },
  apple: { name: "App Store", url: "" }
};

const dialog = document.querySelector("dialog");
const message = document.getElementById("store-message");

for (const button of document.querySelectorAll("[data-store]")) {
  const store = stores[button.dataset.store];
  if (store.url) {
    const link = document.createElement("a");
    link.href = store.url;
    link.append(...button.childNodes);
    button.replaceWith(link);
  } else {
    button.addEventListener("click", () => {
      message.textContent = `The ${store.name} link is coming soon. Ask the BIDA booth team for assistance.`;
      dialog.showModal();
    });
  }
}
