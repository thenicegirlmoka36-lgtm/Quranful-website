
const form = document.getElementById("contactForm");


const statusEl = document.getElementById("formStatus");


if (form) {

  
  form.addEventListener("submit", (event) => {

    
    event.preventDefault();

   
    const nameValue = document.getElementById("name").value.trim();
    const emailValue = document.getElementById("email").value.trim();

   
    if (!nameValue || !emailValue) {
      statusEl.textContent = "يرجى إدخال الاسم والبريد الإلكتروني.";
      return;
    }

    statusEl.textContent = `شكراً ${nameValue}، تم استلام رسالتك بنجاح.`;

    
    form.reset();
  });
}
