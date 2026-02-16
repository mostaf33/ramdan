"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* ================= منع النسخ والاختصارات ================= */
    document.addEventListener("contextmenu", e => e.preventDefault());
    document.addEventListener("selectstart", e => e.preventDefault());
    document.addEventListener("copy", e => e.preventDefault());
    document.addEventListener("keydown", function (e) {
        if (
            e.key === "F12" ||
            (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key)) ||
            (e.ctrlKey && e.key === "U")
        ) {
            e.preventDefault();
        }
    });

    /* ================= Scroll عند تحميل الصفحة ================= */
    const heroSection = document.getElementById("home");
    if (heroSection) heroSection.scrollIntoView({ behavior: "auto" });

    /* ================= Nav Toggle ================= */
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    /* ================= Smooth Scroll ================= */
    const navButtons = document.querySelectorAll(".nav-btn, .btn, .nav-menu a");

    navButtons.forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId =
                this.getAttribute("data-target") ||
                this.getAttribute("href")?.substring(1);

            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
                navMenu?.classList.remove("active");
            }
        });
    });

    /* ================= الأذكار اليومية + الهدف ================= */
    const zekrCards = document.querySelectorAll("#daily-azkar .zekr-card");

    zekrCards.forEach((card, index) => {

        const button = card.querySelector(".zekr-btn");
        const resetBtn = card.querySelector(".reset-btn");
        const countSpan = card.querySelector(".zekr-count span");
        const goalNumber = card.querySelector(".goal-number");
        const progressFill = card.querySelector(".progress-fill");

        let goal = goalNumber ? parseInt(goalNumber.textContent) : 0;
        let count = parseInt(localStorage.getItem(`dailyZekr${index}`)) || 0;

        countSpan.textContent = count;
        updateProgress();

        button?.addEventListener("click", () => {
            count++;
            countSpan.textContent = count;
            localStorage.setItem(`dailyZekr${index}`, count);
            updateProgress();

            if (goal && count >= goal) {
                alert("ما شاء الله! وصلت لهدفك اليوم 🎉");
            }
        });

        resetBtn?.addEventListener("click", () => {
            count = 0;
            countSpan.textContent = count;
            localStorage.setItem(`dailyZekr${index}`, count);
            updateProgress();
        });

        function updateProgress() {
            if (!goal || !progressFill) return;
            let percentage = (count / goal) * 100;
            if (percentage > 100) percentage = 100;
            progressFill.style.width = percentage + "%";
        }

    });

    /* ================= السبحة الإلكترونية ================= */
    const beads = document.querySelectorAll(".tasbeeh-bead");
    const tasbeehAddBtn = document.getElementById("tasbeeh-add");
    const tasbeehResetBtn = document.getElementById("tasbeeh-reset");
    const tasbeehCountSpan = document.querySelector(".tasbeeh-count span");

    let tasbeehCount = parseInt(localStorage.getItem("tasbeehCount")) || 0;
    tasbeehCountSpan.textContent = tasbeehCount;

    function updateBeads() {
        beads.forEach((bead, index) => {
            bead.classList.toggle("active", index < tasbeehCount);
        });
    }

    updateBeads();

    tasbeehAddBtn?.addEventListener("click", () => {
        if (tasbeehCount < beads.length) {
            tasbeehCount++;
            tasbeehCountSpan.textContent = tasbeehCount;
            localStorage.setItem("tasbeehCount", tasbeehCount);
            updateBeads();
        }
    });

    tasbeehResetBtn?.addEventListener("click", () => {
        tasbeehCount = 0;
        tasbeehCountSpan.textContent = tasbeehCount;
        localStorage.setItem("tasbeehCount", tasbeehCount);
        updateBeads();
    });

    beads.forEach((bead, index) => {
        bead.addEventListener("click", () => {
            tasbeehCount = index + 1;
            tasbeehCountSpan.textContent = tasbeehCount;
            localStorage.setItem("tasbeehCount", tasbeehCount);
            updateBeads();
        });
    });

    /* ================= عداد الأدعية ================= */
    const duaaCards = document.querySelectorAll("#daily-duaa .zekr-card");

    duaaCards.forEach((card, index) => {

        const addBtn = card.querySelector(".duaa-btn");
        const resetBtn = card.querySelector(".duaa-reset-btn");
        const countSpan = card.querySelector(".zekr-count span");

        let count = parseInt(localStorage.getItem(`duaa${index}`)) || 0;
        countSpan.textContent = count;

        addBtn?.addEventListener("click", () => {
            count++;
            countSpan.textContent = count;
            localStorage.setItem(`duaa${index}`, count);
        });

        resetBtn?.addEventListener("click", () => {
            count = 0;
            countSpan.textContent = count;
            localStorage.setItem(`duaa${index}`, count);
        });

    });

});
function shareVideo(videoUrl, platform) {
    if(platform === "whatsapp") {
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(videoUrl)}`, "_blank");
    } else if(platform === "messenger") {
        window.open(`https://www.facebook.com/dialog/send?link=${encodeURIComponent(videoUrl)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(videoUrl)}`, "_blank");
    }
}
