/* =========================================================
   JG - APP.JS
   ========================================================= */


/* =========================================================
   TELEGRAM
   ========================================================= */

const tg =
    window.Telegram &&
    window.Telegram.WebApp
        ? window.Telegram.WebApp
        : null;


if (tg) {
    tg.ready();
    tg.expand();
}


/* =========================================================
   GLOBAL DATA
   ========================================================= */

const reservation = {

    category: "",
    channelType: "",
    members: 0,
    channel: "",
    title: "",
    banner: "",
    price: 0,
    fee: 0,
    total: 0

};


const PRICE_PER_MEMBER = 100;


/*
    درآمد Doner برای هر Join کامل
*/

const DONER_EARNING_PER_JOIN = 1500;


/* =========================================================
   DEMO DONER ADS
   بعداً از Backend دریافت می‌شود.
   ========================================================= */

const demoDonerAds = [

    {
        id: "DONER-001",

        channelName: "کانال آموزش و تکنولوژی",

        username: "@TechChannel",

        topic: "آموزش تکنولوژی و ابزارهای کاربردی",

        category: "آموزشی",

        membersRequested: 500,

        currentMembers: 127,

        banner:
            "https://t.me/TechChannel",

        channelLink:
            "https://t.me/TechChannel",

        title:
            "معرفی کانال آموزش تکنولوژی",

        uniqueLink:
            "https://t.me/JGBot?start=ad_DONER001",

        earning:
            DONER_EARNING_PER_JOIN,

        status:
            "آماده شرکت در تبلیغ"

    },


    {
        id: "DONER-002",

        channelName: "کانال سرگرمی روز",

        username: "@FunChannel",

        topic: "سرگرمی، طنز و محتوای روزانه",

        category: "سرگرمی",

        membersRequested: 1000,

        currentMembers: 342,

        banner:
            "https://t.me/FunChannel",

        channelLink:
            "https://t.me/FunChannel",

        title:
            "عضویت در کانال سرگرمی",

        uniqueLink:
            "https://t.me/JGBot?start=ad_DONER002",

        earning:
            DONER_EARNING_PER_JOIN,

        status:
            "آماده شرکت در تبلیغ"

    }

];


/* =========================================================
   HELPERS
   ========================================================= */

function formatNumber(number) {

    return Number(number || 0)
        .toLocaleString("fa-IR");

}


function escapeHtml(value) {

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


function showMessage(message) {

    if (
        typeof window.showToast ===
        "function"
    ) {

        window.showToast(message);

        return;

    }

    alert(message);

}


/* =========================================================
   PAGE NAVIGATION
   ========================================================= */

function openPage(pageId) {

    const pages =
        document.querySelectorAll(".page");


    pages.forEach(function(page) {

        page.classList.remove("active");

    });


    const target =
        document.getElementById(pageId);


    if (!target) {

        console.warn(
            "Page not found:",
            pageId
        );

        return;

    }


    target.classList.add("active");


    document
        .querySelectorAll(".nav-item")
        .forEach(function(item) {

            item.classList.remove("active");

            if (
                item.dataset.page === pageId
            ) {

                item.classList.add("active");

            }

        });


    if (pageId === "adsPage") {

        renderAdDashboard();

    }


    if (pageId === "walletPage") {

        renderWallet();

    }


    if (pageId === "profilePage") {

        renderProfile();

    }


    if (pageId === "linksPage") {

        renderLinks();

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   OWNER
   ========================================================= */

function openOwnerAds() {

    openPage("adsPage");

    const owner =
        document.getElementById(
            "ownerAdsSection"
        );

    const doner =
        document.getElementById(
            "donerAdsSection"
        );


    if (owner) {
        owner.classList.remove("hidden");
    }


    if (doner) {
        doner.classList.add("hidden");
    }

}


function openDonerAds() {

    openPage("adsPage");

    const owner =
        document.getElementById(
            "ownerAdsSection"
        );

    const doner =
        document.getElementById(
            "donerAdsSection"
        );


    if (owner) {
        owner.classList.add("hidden");
    }


    if (doner) {
        doner.classList.remove("hidden");
    }


    renderDonerAds();

}


/* =========================================================
   TELEGRAM USER
   ========================================================= */

function loadTelegramUser() {

    let user = null;


    if (
        tg &&
        tg.initDataUnsafe &&
        tg.initDataUnsafe.user
    ) {

        user =
            tg.initDataUnsafe.user;

    }


    if (!user) {

        user = {

            id: "",

            first_name: "کاربر",

            last_name: "",

            username: ""

        };

    }


    const firstName =
        user.first_name || "کاربر";


    const lastName =
        user.last_name || "";


    const fullName =
        `${firstName} ${lastName}`.trim();


    const username =
        user.username
            ? "@" + user.username
            : "حساب تلگرام";


    const avatarLetter =
        firstName
            .charAt(0)
            .toUpperCase();


    const usernameElement =
        document.getElementById("username");


    if (usernameElement) {

        usernameElement.textContent =
            firstName;

    }


    const profileName =
        document.getElementById("profileName");


    if (profileName) {

        profileName.textContent =
            fullName;

    }


    const profileUsername =
        document.getElementById(
            "profileUsername"
        );


    if (profileUsername) {

        profileUsername.textContent =
            username;

    }


    const telegramId =
        document.getElementById("telegramId");


    if (telegramId) {

        telegramId.textContent =
            user.id || "---";

    }


    const avatar =
        document.getElementById("avatar");


    if (avatar) {

        avatar.textContent =
            avatarLetter;

    }


    const profileAvatar =
        document.getElementById(
            "profileAvatar"
        );


    if (profileAvatar) {

        profileAvatar.textContent =
            avatarLetter;

    }

}


/* =========================================================
   STORAGE
   ========================================================= */

function getReservations() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "jg_ad_reservations"
            ) || "[]"
        );

    } catch (error) {

        console.error(error);

        return [];

    }

}


function saveReservations(data) {

    localStorage.setItem(
        "jg_ad_reservations",
        JSON.stringify(data)
    );

}


/* =========================================================
   RESERVATION
   ========================================================= */

function openReservation() {

    resetReservation();

    openPage("reservationPage");

}


function resetReservation() {

    reservation.category = "";
    reservation.channelType = "";
    reservation.members = 0;
    reservation.channel = "";
    reservation.title = "";
    reservation.banner = "";
    reservation.price = 0;
    reservation.fee = 0;
    reservation.total = 0;


    document
        .querySelectorAll(".reservation-step")
        .forEach(function(step) {

            step.classList.remove("active");

        });


    const firstStep =
        document.getElementById(
            "reservationStep1"
        );


    if (firstStep) {

        firstStep.classList.add("active");

    }


    document
        .querySelectorAll(
            ".reservation-station"
        )
        .forEach(function(station) {

            station.classList.remove(
                "active",
                "completed"
            );

        });


    const station1 =
        document.getElementById(
            "station1"
        );


    if (station1) {

        station1.classList.add("active");

    }


    document
        .querySelectorAll(
            ".category-grid button"
        )
        .forEach(function(button) {

            button.classList.remove(
                "selected"
            );

        });


    document
        .querySelectorAll(
            ".channel-type"
        )
        .forEach(function(button) {

            button.classList.remove(
                "selected",
                "public-selected",
                "private-selected"
            );

        });


    document
        .querySelectorAll(
            ".member-count-grid button"
        )
        .forEach(function(button) {

            button.classList.remove(
                "selected"
            );

        });


    const customMembers =
        document.getElementById(
            "customMemberCount"
        );


    if (customMembers) {

        customMembers.value = "";

    }


    document
        .querySelectorAll(
            ".registered-channel"
        )
        .forEach(function(button) {

            button.classList.remove(
                "selected"
            );

        });


    const title =
        document.getElementById(
            "advertisementTitle"
        );


    if (title) {

        title.value = "";

    }


    const banner =
        document.getElementById(
            "bannerChannelLink"
        );


    if (banner) {

        banner.value = "";

    }


    setButtonState(
        "step1Continue",
        false
    );


    setButtonState(
        "step2Continue",
        false
    );


    setButtonState(
        "step3Continue",
        false
    );

}


/* =========================================================
   BUTTON STATE
   ========================================================= */

function setButtonState(id, enabled) {

    const button =
        document.getElementById(id);


    if (!button) {
        return;
    }


    button.disabled =
        !enabled;


    button.classList.toggle(
        "disabled",
        !enabled
    );

}


/* =========================================================
   STEP 1
   ========================================================= */

function selectCategory(button) {

    if (!button) {
        return;
    }


    document
        .querySelectorAll(
            ".category-grid button"
        )
        .forEach(function(item) {

            item.classList.remove(
                "selected"
            );

        });


    button.classList.add("selected");


    reservation.category =
        button.dataset.category || "";


    validateStep1();

}


function selectChannelType(type) {

    if (
        type !== "public" &&
        type !== "private"
    ) {
        return;
    }


    reservation.channelType =
        type;


    const publicButton =
        document.getElementById(
            "publicChannelType"
        );


    const privateButton =
        document.getElementById(
            "privateChannelType"
        );


    if (publicButton) {

        publicButton.classList.remove(
            "selected",
            "public-selected"
        );

    }


    if (privateButton) {

        privateButton.classList.remove(
            "selected",
            "private-selected"
        );

    }


    if (
        type === "public" &&
        publicButton
    ) {

        publicButton.classList.add(
            "selected",
            "public-selected"
        );

    }


    if (
        type === "private" &&
        privateButton
    ) {

        privateButton.classList.add(
            "selected",
            "private-selected"
        );

    }


    validateStep1();

}


function selectMemberCount(count, button) {

    count = Number(count);


    if (
        !Number.isFinite(count) ||
        count < 100
    ) {
        return;
    }


    document
        .querySelectorAll(
            ".member-count-grid button"
        )
        .forEach(function(item) {

            item.classList.remove(
                "selected"
            );

        });


    if (button) {

        button.classList.add(
            "selected"
        );

    }


    const custom =
        document.getElementById(
            "customMemberCount"
        );


    if (custom) {

        custom.value = "";

    }


    reservation.members =
        Math.floor(count);


    validateStep1();

}


function selectCustomMemberCount() {

    document
        .querySelectorAll(
            ".member-count-grid button"
        )
        .forEach(function(button) {

            button.classList.remove(
                "selected"
            );

        });


    const input =
        document.getElementById(
            "customMemberCount"
        );


    if (!input) {
        return;
    }


    const value =
        Number(input.value);


    if (
        Number.isFinite(value) &&
        value >= 100
    ) {

        reservation.members =
            Math.floor(value);

    } else {

        reservation.members = 0;

    }


    validateStep1();

}


function validateStep1() {

    const valid =

        reservation.category.length > 0 &&

        (
            reservation.channelType === "public" ||
            reservation.channelType === "private"
        ) &&

        reservation.members >= 100;


    setButtonState(
        "step1Continue",
        valid
    );


    return valid;

}


/* =========================================================
   STEP 2
   ========================================================= */

function selectRegisteredChannel(
    button,
    channelName
) {

    if (!button) {
        return;
    }


    document
        .querySelectorAll(
            ".registered-channel"
        )
        .forEach(function(item) {

            item.classList.remove(
                "selected"
            );

        });


    button.classList.add("selected");


    reservation.channel =
        String(channelName || "");


    setButtonState(
        "step2Continue",
        reservation.channel.length > 0
    );

}


function addNewChannel() {

    const channel =
        prompt(
            "لینک کانال تلگرام را وارد کنید:"
        );


    if (!channel) {
        return;
    }


    const clean =
        channel.trim();


    if (!isValidTelegramLink(clean)) {

        showMessage(
            "لینک وارد شده معتبر نیست."
        );

        return;

    }


    document
        .querySelectorAll(
            ".registered-channel"
        )
        .forEach(function(item) {

            item.classList.remove(
                "selected"
            );

        });


    reservation.channel =
        clean;


    setButtonState(
        "step2Continue",
        true
    );

}


function isValidTelegramLink(value) {

    const pattern =
        /^https?:\/\/t\.me\/[A-Za-z0-9_]{4,}$/;


    return pattern.test(value);

}


/* =========================================================
   STEP NAVIGATION
   ========================================================= */

function nextReservationStep(step) {

    step = Number(step);


    if (step === 2) {

        if (!validateStep1()) {

            showMessage(
                "لطفاً دسته‌بندی، نوع کانال و تعداد ممبر را انتخاب کنید."
            );

            return;

        }

    }


    if (step === 3) {

        if (!reservation.channel) {

            showMessage(
                "لطفاً یک کانال انتخاب کنید."
            );

            return;

        }

    }


    if (step === 4) {

        if (!validateReservationStep3()) {
            return;
        }

    }


    document
        .querySelectorAll(
            ".reservation-step"
        )
        .forEach(function(item) {

            item.classList.remove(
                "active"
            );

        });


    const target =
        document.getElementById(
            "reservationStep" + step
        );


    if (!target) {
        return;
    }


    target.classList.add("active");


    document
        .querySelectorAll(
            ".reservation-station"
        )
        .forEach(function(station) {

            const number =
                Number(
                    station.id.replace(
                        "station",
                        ""
                    )
                );


            station.classList.remove(
                "active"
            );


            if (number < step) {

                station.classList.add(
                    "completed"
                );

            } else {

                station.classList.remove(
                    "completed"
                );

            }


            if (number === step) {

                station.classList.add(
                    "active"
                );

            }

        });


    if (step === 4) {

        calculateReservation();

        renderReservationSummary();

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   STEP 3
   ========================================================= */

function validateReservationStep3() {

    const titleElement =
        document.getElementById(
            "advertisementTitle"
        );


    const bannerElement =
        document.getElementById(
            "bannerChannelLink"
        );


    if (
        !titleElement ||
        !bannerElement
    ) {

        return false;

    }


    const title =
        titleElement.value.trim();


    const banner =
        bannerElement.value.trim();


    const titleValid =
        title.length > 8;


    const bannerValid =
        isValidTelegramLink(banner);


    reservation.title =
        title;


    reservation.banner =
        banner;


    const valid =
        titleValid &&
        bannerValid;


    setButtonState(
        "step3Continue",
        valid
    );


    return valid;

}


/* =========================================================
   PRICE
   ========================================================= */

function calculateReservation() {

    reservation.price =
        reservation.members *
        PRICE_PER_MEMBER;


    reservation.fee =
        Math.round(
            reservation.price * 0.05
        );


    reservation.total =
        reservation.price +
        reservation.fee;

}


/* =========================================================
   SUMMARY
   ========================================================= */

function renderReservationSummary() {

    const elements = {

        channel:
            document.getElementById(
                "summaryChannel"
            ),

        category:
            document.getElementById(
                "summaryCategory"
            ),

        members:
            document.getElementById(
                "summaryMembers"
            ),

        channelType:
            document.getElementById(
                "summaryChannelType"
            ),

        title:
            document.getElementById(
                "summaryTitle"
            ),

        banner:
            document.getElementById(
                "summaryBanner"
            ),

        price:
            document.getElementById(
                "summaryPrice"
            ),

        fee:
            document.getElementById(
                "summaryFee"
            ),

        total:
            document.getElementById(
                "summaryTotal"
            )

    };


    if (elements.channel) {

        elements.channel.textContent =
            reservation.channel;

    }


    if (elements.category) {

        elements.category.textContent =
            reservation.category;

    }


    if (elements.members) {

        elements.members.textContent =
            formatNumber(
                reservation.members
            );

    }


    if (elements.channelType) {

        elements.channelType.textContent =
            reservation.channelType ===
            "public"
                ? "پابلیک"
                : "پرایوت";

    }


    if (elements.title) {

        elements.title.textContent =
            reservation.title;

    }


    if (elements.banner) {

        elements.banner.textContent =
            reservation.banner;

    }


    if (elements.price) {

        elements.price.textContent =
            formatNumber(
                reservation.price
            ) +
            " تومان";

    }


    if (elements.fee) {

        elements.fee.textContent =
            formatNumber(
                reservation.fee
            ) +
            " تومان";

    }


    if (elements.total) {

        elements.total.textContent =
            formatNumber(
                reservation.total
            ) +
            " تومان";

    }

}


/* =========================================================
   SUBMIT
   ========================================================= */

function submitReservation() {

    if (!validateStep1()) {

        showMessage(
            "اطلاعات مرحله اول کامل نیست."
        );

        return;

    }


    if (!reservation.channel) {

        showMessage(
            "کانال تبلیغ انتخاب نشده است."
        );

        return;

    }


    if (!validateReservationStep3()) {

        showMessage(
            "عنوان یا لینک تبلیغ صحیح نیست."
        );

        return;

    }


    calculateReservation();


    const reservationItem = {

        id:
            "AD-" +
            Date.now(),

        channel:
            reservation.channel,

        category:
            reservation.category,

        members:
            reservation.members,

        channelType:
            reservation.channelType,

        title:
            reservation.title,

        banner:
            reservation.banner,

        price:
            reservation.price,

        fee:
            reservation.fee,

        total:
            reservation.total,

        status:
            "در انتظار بررسی",

        date:
            new Date().toLocaleDateString(
                "fa-IR"
            ),

        timestamp:
            Date.now()

    };


    const history =
        getReservations();


    history.unshift(
        reservationItem
    );


    saveReservations(
        history
    );


    renderAdDashboard();

    renderProfile();


    sendReservationToBackend(
        reservationItem
    );


    showMessage(
        "رزرو تبلیغ با موفقیت ثبت شد."
    );


    openOwnerAds();

}


/* =========================================================
   BACKEND
   ========================================================= */

async function sendReservationToBackend(data) {

    /*
        اینجا API واقعی Backend قرار می‌گیرد.

        مثال:

        await fetch("/api/reservations", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
    */


    console.log(
        "JG Reservation:",
        data
    );

}


/* =========================================================
   ADS DASHBOARD
   ========================================================= */

function renderAdDashboard() {

    const history =
        getReservations();


    const active =
        history.filter(
            function(item) {

                return (
                    item.status ===
                    "فعال"
                );

            }
        ).length;


    const purchased =
        history.length;


    const orderedMembers =
        history.reduce(
            function(total, item) {

                return (
                    total +
                    Number(
                        item.members || 0
                    )
                );

            },
            0
        );


    const activeElement =
        document.getElementById(
            "activeAdsCount"
        );


    if (activeElement) {

        activeElement.textContent =
            formatNumber(active);

    }


    const purchasedElement =
        document.getElementById(
            "purchasedAdsCount"
        );


    if (purchasedElement) {

        purchasedElement.textContent =
            formatNumber(purchased);

    }


    const membersElement =
        document.getElementById(
            "orderedMembersCount"
        );


    if (membersElement) {

        membersElement.textContent =
            formatNumber(
                orderedMembers
            );

    }


    renderAdHistory(
        history
    );

}


/* =========================================================
   AD HISTORY
   ========================================================= */

function renderAdHistory(history) {

    const container =
        document.getElementById(
            "adHistory"
        );


    if (!container) {
        return;
    }


    if (
        !history ||
        history.length === 0
    ) {

        container.innerHTML = `

            <div class="ad-empty">

                <div>
                    ◌
                </div>

                <strong>
                    هنوز تبلیغی ثبت نکرده‌ای
                </strong>

                <small>
                    اولین تبلیغ خودت را رزرو کن.
                </small>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    history.forEach(function(item) {

        const card =
            document.createElement("div");


        card.className =
            "ad-history-card";


        card.innerHTML = `

            <div class="ad-history-top">

                <div>

                    <strong>
                        ${escapeHtml(item.title)}
                    </strong>

                    <small>
                        ${escapeHtml(item.channel)}
                    </small>

                </div>

                <span>
                    ${escapeHtml(item.status)}
                </span>

            </div>


            <div class="ad-history-info">

                <div>

                    <small>
                        دسته‌بندی
                    </small>

                    <strong>
                        ${escapeHtml(item.category)}
                    </strong>

                </div>


                <div>

                    <small>
                        ممبر خواسته شده
                    </small>

                    <strong>
                        ${formatNumber(item.members)}
                    </strong>

                </div>


                <div>

                    <small>
                        نوع
                    </small>

                    <strong>
                        ${
                            item.channelType ===
                            "public"
                                ? "پابلیک"
                                : "پرایوت"
                        }
                    </strong>

                </div>


                <div>

                    <small>
                        تاریخ
                    </small>

                    <strong>
                        ${escapeHtml(item.date)}
                    </strong>

                </div>


                <div>

                    <small>
                        مبلغ
                    </small>

                    <strong>
                        ${formatNumber(item.total)}
                        تومان
                    </strong>

                </div>

            </div>

        `;


        container.appendChild(card);

    });

}


/* =========================================================
   DONER ADS
   ========================================================= */

function renderDonerAds() {

    const container =
        document.getElementById(
            "donerAdsList"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    if (demoDonerAds.length === 0) {

        container.innerHTML = `

            <div class="ad-empty">

                <div>
                    ◌
                </div>

                <strong>
                    فعلاً تبلیغی برای شرکت وجود ندارد
                </strong>

                <small>
                    بعداً دوباره بررسی کنید.
                </small>

            </div>

        `;

        return;

    }


    demoDonerAds.forEach(function(ad) {

        const card =
            document.createElement("div");


        card.className =
            "doner-ad-card";


        const initial =
            ad.channelName
                .charAt(0)
                .toUpperCase();


        card.innerHTML = `

            <div class="doner-ad-header">

                <div class="doner-channel-avatar">
                    ${escapeHtml(initial)}
                </div>


                <div class="doner-ad-main">

                    <strong>
                        ${escapeHtml(ad.channelName)}
                    </strong>

                    <small>
                        ${escapeHtml(ad.username)}
                    </small>

                </div>


                <div class="doner-ad-price">
                    +${formatNumber(ad.earning)}
                    تومان
                </div>

            </div>


            <div class="doner-ad-info">

                <div class="doner-ad-info-box">

                    <span>
                        موضوع
                    </span>

                    <strong>
                        ${escapeHtml(ad.topic)}
                    </strong>

                </div>


                <div class="doner-ad-info-box">

                    <span>
                        ممبر خواسته شده
                    </span>

                    <strong>
                        ${formatNumber(ad.membersRequested)}
                    </strong>

                </div>

            </div>


            <button
                class="doner-join-button"
                onclick="openDonerDetail('${escapeHtml(ad.id)}')"
            >
                شرکت
            </button>

        `;


        container.appendChild(card);

    });

}


/* =========================================================
   DONER DETAIL
   ========================================================= */

function getDonerAd(id) {

    return demoDonerAds.find(
        function(ad) {

            return ad.id === id;

        }
    );

}


function openDonerDetail(id) {

    const ad =
        getDonerAd(id);


    if (!ad) {

        showMessage(
            "تبلیغ پیدا نشد."
        );

        return;

    }


    renderDonerDetail(ad);


    openPage(
        "donerDetailPage"
    );

}


function renderDonerDetail(ad) {

    const container =
        document.getElementById(
            "donerDetail"
        );


    if (!container) {
        return;
    }


    const initial =
        ad.channelName
            .charAt(0)
            .toUpperCase();


    container.innerHTML = `

        <div class="doner-detail-card">

            <div class="doner-detail-head">

                <div class="doner-detail-avatar">
                    ${escapeHtml(initial)}
                </div>

                <div>

                    <strong>
                        ${escapeHtml(ad.channelName)}
                    </strong>

                    <small>
                        ${escapeHtml(ad.username)}
                    </small>

                </div>

            </div>


            <div class="doner-detail-body">

                <div class="doner-info-row">

                    <span>
                        موضوع
                    </span>

                    <strong>
                        ${escapeHtml(ad.topic)}
                    </strong>

                </div>


                <div class="doner-info-row">

                    <span>
                        دسته‌بندی
                    </span>

                    <strong>
                        ${escapeHtml(ad.category)}
                    </strong>

                </div>


                <div class="doner-info-row">

                    <span>
                        ممبر خواسته شده
                    </span>

                    <strong>
                        ${formatNumber(ad.membersRequested)}
                    </strong>

                </div>


                <div class="doner-info-row">

                    <span>
                        لینک کانال
                    </span>

                    <strong>
                        ${escapeHtml(ad.channelLink)}
                    </strong>

                </div>


                <div class="doner-info-row">

                    <span>
                        لینک بنر
                    </span>

                    <strong>
                        ${escapeHtml(ad.banner)}
                    </strong>

                </div>


                <div class="doner-info-row">

                    <span>
                        عنوان تبلیغ
                    </span>

                    <strong>
                        ${escapeHtml(ad.title)}
                    </strong>

                </div>


                <div class="doner-earning">

                    <span>
                        درآمد هر Join کامل
                    </span>

                    <strong>
                        ${formatNumber(ad.earning)}
                        تومان
                    </strong>

                </div>


                <div class="doner-checklist">

                    <div class="doner-check-item done">

                        <div class="check-icon">
                            ✓
                        </div>

                        <strong>
                            Join
                        </strong>

                        <small>
                            انجام شد
                        </small>

                    </div>


                    <div class="doner-check-item">

                        <div class="check-icon">
                            ✓
                        </div>

                        <strong>
                            Left
                        </strong>

                        <small>
                            بررسی
                        </small>

                    </div>


                    <div class="doner-check-item">

                        <div class="check-icon">
                            ✓
                        </div>

                        <strong>
                            Join کامل
                        </strong>

                        <small>
                            تایید سیستم
                        </small>

                    </div>


                    <div class="doner-check-item">

                        <div class="check-icon">
                            ✓
                        </div>

                        <strong>
                            درآمد
                        </strong>

                        <small>
                            +${formatNumber(ad.earning)}
                            تومان
                        </small>

                    </div>

                </div>


                <div class="unique-link-box">

                    <span>
                        لینک اختصاصی شرکت در تبلیغ
                    </span>


                    <div class="unique-link-row">

                        <input
                            id="uniqueAdLink"
                            class="unique-link-input"
                            value="${escapeHtml(ad.uniqueLink)}"
                            readonly
                        >


                        <button
                            class="copy-link-button"
                            onclick="copyUniqueLink()"
                        >
                            کپی
                        </button>

                    </div>

                </div>

            </div>

        </div>

    `;

}


/* =========================================================
   COPY UNIQUE LINK
   ========================================================= */

async function copyUniqueLink() {

    const input =
        document.getElementById(
            "uniqueAdLink"
        );


    if (!input) {
        return;
    }


    try {

        await navigator.clipboard.writeText(
            input.value
        );


        showMessage(
            "لینک اختصاصی کپی شد."
        );

    } catch (error) {

        input.select();

        document.execCommand(
            "copy"
        );


        showMessage(
            "لینک کپی شد."
        );

    }

}


/* =========================================================
   WALLET
   ========================================================= */

function getWalletBalance() {

    const value =
        localStorage.getItem(
            "jg_wallet_balance"
        );


    return Number(
        value || 0
    );

}


function setWalletBalance(amount) {

    localStorage.setItem(
        "jg_wallet_balance",
        String(
            Math.max(
                0,
                Number(amount || 0)
            )
        )
    );

}


function renderWallet() {

    const balance =
        getWalletBalance();


    const wallet =
        document.getElementById(
            "walletBalance"
        );


    if (wallet) {

        wallet.textContent =
            formatNumber(balance);

    }


    const topWallet =
        document.getElementById(
            "topWalletBalance"
        );


    if (topWallet) {

        topWallet.textContent =
            formatNumber(balance);

    }


    const accepted =
        document.getElementById(
            "acceptedIncome"
        );


    if (accepted) {

        accepted.textContent =
            "+" +
            formatNumber(balance);

    }

}


function withdraw() {

    const balance =
        getWalletBalance();


    if (balance <= 0) {

        showMessage(
            "موجودی قابل برداشت ندارید."
        );

        return;

    }


    showMessage(
        "درخواست برداشت شما برای بررسی ثبت می‌شود."
    );

}


/* =========================================================
   PROFILE
   ========================================================= */

function renderProfile() {

    const history =
        getReservations();


    const purchased =
        history.length;


    const members =
        history.reduce(
            function(total, item) {

                return (
                    total +
                    Number(
                        item.members || 0
                    )
                );

            },
            0
        );


    const campaign =
        history.filter(
            function(item) {

                return (
                    item.status ===
                    "فعال"
                );

            }
        ).length;


    const purchasedElement =
        document.getElementById(
            "profilePurchasedAds"
        );


    if (purchasedElement) {

        purchasedElement.textContent =
            formatNumber(purchased);

    }


    const memberElement =
        document.getElementById(
            "memberCount"
        );


    if (memberElement) {

        memberElement.textContent =
            formatNumber(members);

    }


    const campaignElement =
        document.getElementById(
            "campaignCount"
        );


    if (campaignElement) {

        campaignElement.textContent =
            formatNumber(campaign);

    }


    const linkCount =
        document.getElementById(
            "linkCount"
        );


    if (linkCount) {

        linkCount.textContent =
            formatNumber(history.length);

    }

}


/* =========================================================
   TELEGRAM LINK
   ========================================================= */

function openTelegramLink(url) {

    if (!url) {
        return;
    }


    if (
        tg &&
        typeof tg.openTelegramLink ===
        "function"
    ) {

        tg.openTelegramLink(url);

        return;

    }


    window.open(
        url,
        "_blank"
    );

}


/* =========================================================
   CLOSE APP
   ========================================================= */

function closeApp() {

    if (
        tg &&
        typeof tg.close ===
        "function"
    ) {

        tg.close();

        return;

    }


    window.history.back();

}


/* =========================================================
   LINKS
   ========================================================= */

function renderLinks() {

    const container =
        document.getElementById(
            "linksContainer"
        );


    if (!container) {
        return;
    }


    const history =
        getReservations();


    if (history.length === 0) {

        container.innerHTML = `

            <div class="ad-empty">

                <div>
                    🔗
                </div>

                <strong>
                    هنوز لینکی ندارید
                </strong>

                <small>
                    بعد از ثبت تبلیغ لینک‌ها نمایش داده می‌شوند.
                </small>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    history.forEach(function(item) {

        const box =
            document.createElement("div");


        box.className =
            "ad-history-card";


        box.innerHTML = `

            <div class="ad-history-top">

                <div>

                    <strong>
                        ${escapeHtml(item.title)}
                    </strong>

                    <small>
                        ${escapeHtml(item.banner)}
                    </small>

                </div>

                <span>
                    ${escapeHtml(item.status)}
                </span>

            </div>

        `;


        container.appendChild(box);

    });

}


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initializeApp() {

    loadTelegramUser();

    renderAdDashboard();

    renderWallet();

    renderProfile();

    renderLinks();

    renderDonerAds();


    const pages =
        document.querySelectorAll(
            ".page"
        );


    let activeFound = false;


    pages.forEach(function(page) {

        if (
            page.classList.contains(
                "active"
            )
        ) {

            activeFound = true;

        }

    });


    if (!activeFound) {

        openPage("homePage");

    }


    validateStep1();

    validateReservationStep3();

}


/* =========================================================
   DOM READY
   ========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApp
    );

} else {

    initializeApp();

}


/* =========================================================
   ENTER
   ========================================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key ===
            "Enter"
        ) {

            const target =
                event.target;


            if (
                target &&
                target.tagName ===
                "INPUT"
            ) {

                event.preventDefault();

            }

        }

    }
);


/* =========================================================
   PUBLIC API
   ========================================================= */

window.JG = {

    openPage,

    openReservation,

    openOwnerAds,

    openDonerAds,

    openDonerDetail,

    selectCategory,

    selectChannelType,

    selectMemberCount,

    selectCustomMemberCount,

    nextReservationStep,

    submitReservation,

    renderAdDashboard,

    renderDonerAds,

    renderWallet,

    renderProfile,

    getReservations,

    getWalletBalance,

    copyUniqueLink

};
