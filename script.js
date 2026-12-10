const WHATSAPP_NUMBER = "5511913075129";

document.addEventListener("DOMContentLoaded", () => {


const title = document.getElementById("typed-title");

const isMobile = window.matchMedia("(max-width: 600px)").matches;

const fullText = isMobile
  ? "Beleza em cada detalhe,\npersonalidade em cada\nunha."
  : "Beleza em cada detalhe,\npersonalidade em cada unha.";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (title) {
  if (reduceMotion) {
    title.textContent = "";

    fullText.split("\n").forEach((line, index) => {
      if (index > 0) {
        title.appendChild(document.createElement("br"));
      }

      title.append(line);
    });

  } else {
    title.textContent = "";
    let index = 0;

    const write = () => {
      if (index < fullText.length) {
        const character = fullText.charAt(index);

        if (character === "\n") {
          title.appendChild(document.createElement("br"));
        } else {
          const letter = document.createElement("span");
          letter.className = "typed-letter";
          letter.textContent = character;
          title.appendChild(letter);
        }

        index++;

        window.setTimeout(
          write,
          character === "," ? 230 : character === " " ? 35 : 75
        );
      }
    };

    window.setTimeout(write, 550);
  }
}




  const sparkleLayer = document.querySelector(".hero-sparkles");
  if (sparkleLayer && !reduceMotion) {
    const positions = [
      [13, 25, 0], [82, 20, 450], [20, 72, 900],
      [88, 66, 300], [70, 83, 700], [8, 53, 1100],
      [92, 39, 550], [35, 17, 1300], [62, 14, 850]
    ];
    positions.forEach(([left, top, delay]) => {
      const star = document.createElement("span");
      star.className = "sparkle";
      star.textContent = "✧";
      star.style.left = `${left}%`;
      star.style.top = `${top}%`;
      star.style.animationDelay = `${delay}ms`;
      star.style.fontSize = `${12 + (delay % 3) * 3}px`;
      sparkleLayer.appendChild(star);
    });
  }

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });

    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
    const url = new URL(link.href);
    if (!url.pathname.replace("/", "")) {
      url.pathname = WHATSAPP_NUMBER;
      link.href = url.toString();
    }
  });



  // =================================
  // SISTEMA DE AGENDAMENTO WHATSAPP
  // =================================

  const bookingModal = document.getElementById("bookingModal");
  const bookingForm = document.getElementById("bookingForm");
  const bookingName = document.getElementById("bookingName");
  const bookingService = document.getElementById("bookingService");
  const bookingDate = document.getElementById("bookingDate");
  const closeBooking = document.getElementById("closeBooking");

  // Impede selecionar datas anteriores ao dia atual
  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  bookingDate.min = localToday;

  // Abrir formulário ao clicar nos botões do WhatsApp
  document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {

    link.addEventListener("click", event => {
      event.preventDefault();

      // Limpa os campos
      bookingForm.reset();

      // Preenche automaticamente se veio de um card de serviço
      bookingService.value = link.dataset.service || "";

      // Abre a janela
      bookingModal.classList.add("active");
      bookingModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("booking-open");

      // Foca no primeiro campo
      setTimeout(() => bookingName.focus(), 200);
    });

  });

  // Fechar formulário
  function closeBookingModal() {
    bookingModal.classList.remove("active");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("booking-open");
  }

  closeBooking.addEventListener("click", closeBookingModal);

  // Fechar clicando fora da janela
  bookingModal.addEventListener("click", event => {
    if (event.target === bookingModal) {
      closeBookingModal();
    }
  });

  // Fechar com ESC
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && bookingModal.classList.contains("active")) {
      closeBookingModal();
    }
  });

  // Enviar informações para o WhatsApp
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = bookingName.value.trim();
    const service = bookingService.value.trim();
    const dateParts = bookingDate.value.split("-");

    const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    const message =
      `Olá, Luiza! Tudo bem? 💙\n\n` +
      `Gostaria de solicitar um agendamento na Nails By Luh.\n\n` +
      `*Nome:* ${name}\n` +
      `*Serviço desejado:* ${service}\n` +
      `*Dia desejado:* ${formattedDate}\n\n` +
      `Aguardo seu retorno para confirmar o horário. Obrigada!`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    closeBookingModal();
    bookingForm.reset();
  });


  const infoItems = document.querySelectorAll(".info-item");
  infoItems.forEach(item => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        infoItems.forEach(other => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
});
