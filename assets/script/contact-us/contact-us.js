const handleForm = () => {
  const form = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !message) {
      alert("Please fill all required fields.");
      return;
    }

    const whatsappNumber = "919502857043";
    const whatsappText = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

    if (formSuccess) {
      formSuccess.classList.remove("d-none");
      formSuccess.textContent = "Opening WhatsApp with your message...";
    }

    window.open(whatsappUrl, "_blank");
  });
};

export default handleForm;
