/* =========================================================
   JG APP.JS
   ========================================================= */

"use strict";


/* =========================================================
   TELEGRAM
   ========================================================= */

const tg = window.Telegram?.WebApp || null;

if (tg) {
    tg.ready();
    tg.expand();

    try {
        tg.setHeaderColor("#0b0f14");
        tg.setBackgroundColor("#0b0f14");
    } catch (error) {
        console.warn("Telegram API:", error);
    }
}


/* =========================================================
   APP STATE
   ========================================================= */

const state = {

    currentPage: "homePage",

    wallet: 0,

    category: null,

    channelType: null,

    memberCount: null,

    selectedChannel: null,

    advertisementTitle: "",

    bannerLink: "",

    profileSymbol: "★",

    selectedAchievement: null,

    activeLevel: 1,

    purchasedAds: [],

    channels: [

        {
            name: "Example Channel",
            username: "@ExampleChannel",
            type: "public"
        },

        {
            name: "JG Channel",
            username: "@JGChannel",
            type: "public"
        }

    ],

    ads: [

        {
            id: 1,
            title: "تبلیغ JG",
            category: "دیلی",
            channel: "@ExampleChannel",
            members: 500,
            price: 750000,
            status: "active"
        },

        {
            id: 2,
            title: "معرفی کانال",
            category: "تکست",
            channel: "@JGChannel",
            members: 1000,
            price: 1500000,
            status: "active"
        }

    ]

};


/* =========================================================
   TELEGRAM USER
   ========================================================= */

function loadTelegramUser() {

    const user = tg?.initDataUnsafe?.user;

    if (!user) {
        return;
    }

    const firstName = user.first_name || "کاربر";

    const lastName = user.last_name || "";

    const fullName =
        `${firstName} ${lastName}`.trim();

    const username =
        user.username
            ? `@${user.username}`
            : "بدون یوزرنیم";

    const avatar =
        firstName.charAt(0) || "ک";


    setText("username", fullName);

    setText("profileName", fullName);

    setText("profileUsername", username);

    setText("telegramId", user.id || "---");

    setText("avatar", avatar);

    setText("profileAvatar", state.profileSymbol);

}


/* =========================================================
   PAGE NAVIGATION
   ========================================================= */

function openPage(pageId) {

    const pages =
        document.querySelectorAll(".page");

    pages.forEach(page => {

        page.classList.remove("active");

        page.style.display = "";

    });


    const target =
        document.getElementById(pageId);

    if (!target) {
        console.warn("Page not found:", pageId);
        return;
    }


    target.classList.add("active");

    state.currentPage = pageId;


    updateBottomNavigation(pageId);


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    if (pageId === "adsPage") {
        renderAdsDashboard();
    }

    if (pageId === "walletPage") {
        updateWallet();
    }

    if (pageId === "profilePage") {
        updateProfile();
    }

    if (pageId === "channelsPage") {
        renderChannels();
    }

    if (pageId === "adminPage") {
        renderAdmin();
    }

}


/* =========================================================
   BOTTOM NAVIGATION
   ========================================================= */

function updateBottomNavigation(pageId) {

    const navItems =
        document.querySelectorAll(".nav-item");


    navItems.forEach(item => {

        const target =
            item.dataset.page;

        item.classList.toggle(
            "active",
            target === pageId
        );

    });

}


/* =========================================================
   OWNER / DONER
   ========================================================= */

function openOwnerAds() {

    openPage("adsPage");

    const owner =
        document.getElementById("ownerAdsSection");

    const doner =
        document.getElementById("donerAdsSection");

    owner?.classList.remove("hidden");

    doner?.classList.add("hidden");

    renderAdHistory();

}


function openDonerAds() {

    openPage("adsPage");

    const owner =
        document.getElementById("ownerAdsSection");

    const doner =
        document.getElementById("donerAdsSection");

    owner?.classList.add("hidden");

    doner?.classList.remove("hidden");

    renderDonerAds();

}


/* =========================================================
   RESERVATION
   ========================================================= */

function openReservation() {

    resetReservation();

    openPage("reservationPage");

}


/* =========================================================
   RESET RESERVATION
   ========================================================= */

function resetReservation() {

    state.category = null;

    state.channelType = null;

    state.memberCount = null;

    state.selectedChannel = null;

    state.advertisementTitle = "";

    state.bannerLink = "";


    document
        .querySelectorAll(".category-grid button")
        .forEach(button => {
            button.classList.remove("selected");
        });


    document
        .querySelectorAll(".channel-type")
        .forEach(button => {
            button.classList.remove("selected");
        });


    document
        .querySelectorAll(".member-count-grid button")
        .forEach(button => {
            button.classList.remove("selected");
        });


    document
        .querySelectorAll(".registered-channel")
        .forEach(button => {
            button.classList.remove("selected");
        });


    const custom =
        document.getElementById("customMemberCount");

    if (custom) {
        custom.value = "";
    }


    const title =
        document.getElementById("advertisementTitle");

    if (title) {
        title.value = "";
    }


    const banner =
        document.getElementById("bannerChannelLink");

    if (banner) {
        banner.value = "";
    }


    showReservationStep(1);

}


/* =========================================================
   RESERVATION STEP
   ========================================================= */

function showReservationStep(step) {

    document
        .querySelectorAll(".reservation-step")
        .forEach(section => {

            section.classList.remove("active");

        });


    const target =
        document.getElementById(
            `reservationStep${step}`
        );

    target?.classList.add("active");


    document
        .querySelectorAll(".reservation-station")
        .forEach((station, index) => {

            station.classList.toggle(
                "active",
                index < step
            );

        });


    if (step === 4) {
        updateReservationSummary();
    }

}


function nextReservationStep(step) {

    if (step === 2) {

        if (
            !state.category ||
            !state.channelType ||
            !state.memberCount
        ) {
            toast("لطفاً تمام گزینه‌های مرحله اول را انتخاب کنید.");
            return;
        }

    }


    if (step === 3) {

        if (!state.selectedChannel) {
            toast("لطفاً یک کانال انتخاب کنید.");
            return;
        }

    }


    if (step === 4) {

        if (!validateReservationStep3()) {
            return;
        }

    }


    showReservationStep(step);

}


/* =========================================================
   CATEGORY
   ========================================================= */

function selectCategory(button) {

    document
        .querySelectorAll(".category-grid button")
        .forEach(item => {
            item.classList.remove("selected");
        });


    button.classList.add("selected");


    state.category =
        button.dataset.category;


    validateStep1();

}


/* =========================================================
   CHANNEL TYPE
   ========================================================= */

function selectChannelType(type) {

    state.channelType = type;


    const publicButton =
        document.getElementById("publicChannelType");

    const privateButton =
        document.getElementById("privateChannelType");


    publicButton?.classList.toggle(
        "selected",
        type === "public"
    );

    privateButton?.classList.toggle(
        "selected",
        type === "private"
    );


    validateStep1();

}


/* =========================================================
   MEMBER COUNT
   ========================================================= */

function selectMemberCount(count, button) {

    state.memberCount = Number(count);


    document
        .querySelectorAll(".member-count-grid button")
        .forEach(item => {
            item.classList.remove("selected");
        });


    button?.classList.add("selected");


    const custom =
        document.getElementById("customMemberCount");

    if (custom) {
        custom.value = "";
    }


    validateStep1();

}


function selectCustomMemberCount() {

    const input =
        document.getElementById("customMemberCount");

    if (!input) {
        return;
    }


    const value =
        Number(input.value);


    if (value >= 100) {

        state.memberCount = value;


        document
            .querySelectorAll(".member-count-grid button")
            .forEach(item => {
                item.classList.remove("selected");
            });

    } else {

        state.memberCount = null;

    }


    validateStep1();

}


/* =========================================================
   VALIDATE STEP 1
   ========================================================= */

function validateStep1() {

    const valid =
        Boolean(
            state.category &&
            state.channelType &&
            state.memberCount &&
            state.memberCount >= 100
        );


    const button =
        document.getElementById("step1Continue");

    if (!button) {
        return;
    }


    button.disabled = !valid;

    button.classList.toggle(
        "disabled",
        !valid
    );

}


/* =========================================================
   REGISTERED CHANNEL
   ========================================================= */

function selectRegisteredChannel(button, username) {

    document
        .querySelectorAll(".registered-channel")
        .forEach(item => {
            item.classList.remove("selected");
        });


    button.classList.add("selected");


    state.selectedChannel = username;


    const continueButton =
        document.getElementById("step2Continue");


    if (continueButton) {

        continueButton.disabled = false;

        continueButton.classList.remove(
            "disabled"
        );

    }

}


/* =========================================================
   ADD CHANNEL
   ========================================================= */

function addNewChannel() {

    const name =
        prompt("نام کانال را وارد کنید:");

    if (!name) {
        return;
    }


    const username =
        prompt("یوزرنیم کانال را وارد کنید، مثال: @MyChannel");

    if (!username) {
        return;
    }


    const normalizedUsername =
        username.startsWith("@")
            ? username
            : `@${username}`;


    const channel = {

        name: name.trim(),

        username:
            normalizedUsername.trim(),

        type: "public"

    };


    state.channels.push(channel);


    renderChannels();


    toast("کانال با موفقیت اضافه شد.");

}


/* =========================================================
   RENDER CHANNELS
   ========================================================= */

function renderChannels() {

    const container =
        document.getElementById("channelsContainer");

    if (!container) {
        return;
    }


    container.innerHTML = "";


    state.channels.forEach(channel => {

        const item =
            document.createElement("div");

        item.className =
            "channel-list-item";


        const avatar =
            document.createElement("div");

        avatar.className =
            "registered-channel-avatar";

        avatar.textContent =
            channel.name.charAt(0);


        const info =
            document.createElement("div");


        const name =
            document.createElement("strong");

        name.textContent =
            channel.name;


        const username =
            document.createElement("small");

        username.textContent =
            channel.username;


        info.appendChild(name);

        info.appendChild(username);


        const type =
            document.createElement("b");

        type.textContent =
            channel.type === "public"
                ? "پابلیک"
                : "پرایوت";


        item.appendChild(avatar);

        item.appendChild(info);

        item.appendChild(type);


        container.appendChild(item);

    });

}


/* =========================================================
   STEP 3 VALIDATION
   ========================================================= */

function validateReservationStep3() {

    const titleInput =
        document.getElementById("advertisementTitle");

    const bannerInput =
        document.getElementById("bannerChannelLink");

    if (!titleInput || !bannerInput) {
        return false;
    }


    const title =
        titleInput.value.trim();

    const banner =
        bannerInput.value.trim();


    const valid =
        title.length >= 3 &&
        isValidUrl(banner);


    const button =
        document.getElementById("step3Continue");


    if (button) {

        button.disabled = !valid;

        button.classList.toggle(
            "disabled",
            !valid
        );

    }


    state.advertisementTitle = title;

    state.bannerLink = banner;


    return valid;

}


/* =========================================================
   URL VALIDATION
   ========================================================= */

function isValidUrl(value) {

    try {

        const url =
            new URL(value);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );

    } catch {

        return false;

    }

}


/* =========================================================
   RESERVATION PRICE
   ========================================================= */

function calculateAdPrice() {

    const members =
        Number(state.memberCount || 0);


    /*
       قیمت نمونه:
       هر ممبر 1500 تومان
    */

    const price =
        members * 1500;


    const fee =
        Math.round(price * 0.05);


    const total =
        price + fee;


    return {

        price,

        fee,

        total

    };

}


/* =========================================================
   SUMMARY
   ========================================================= */

function updateReservationSummary() {

    const prices =
        calculateAdPrice();


    setText(
        "summaryChannel",
        state.selectedChannel || "-"
    );


    setText(
        "summaryCategory",
        state.category || "-"
    );


    setText(
        "summaryMembers",
        formatNumber(state.memberCount)
    );


    setText(
        "summaryChannelType",
        state.channelType === "public"
            ? "پابلیک"
            : "پرایوت"
    );


    setText(
        "summaryTitle",
        state.advertisementTitle || "-"
    );


    setText(
        "summaryBanner",
        state.bannerLink || "-"
    );


    setText(
        "summaryPrice",
        `${formatNumber(prices.price)} تومان`
    );


    setText(
        "summaryFee",
        `${formatNumber(prices.fee)} تومان`
    );


    setText(
        "summaryTotal",
        `${formatNumber(prices.total)} تومان`
    );

}


/* =========================================================
   SUBMIT RESERVATION
   ========================================================= */

function submitReservation() {

    if (
        !state.category ||
        !state.channelType ||
        !state.memberCount ||
        !state.selectedChannel ||
        !state.advertisementTitle ||
        !state.bannerLink
    ) {

        toast(
            "اطلاعات رزرو کامل نیست."
        );

        return;

    }


    const prices =
        calculateAdPrice();


    if (state.wallet < prices.total) {

        toast(
            "موجودی کیف پول برای این رزرو کافی نیست."
        );

        return;

    }


    state.wallet -= prices.total;


    const ad = {

        id: Date.now(),

        title:
            state.advertisementTitle,

        category:
            state.category,

        channel:
            state.selectedChannel,

        members:
            state.memberCount,

        price:
            prices.total,

        status:
            "pending",

        banner:
            state.bannerLink,

        createdAt:
            new Date().toISOString()

    };


    state.purchasedAds.push(ad);


    saveState();


    updateWallet();

    renderAdsDashboard();

    renderAdHistory();


    toast(
        "رزرو تبلیغ با موفقیت ثبت شد."
    );


    setTimeout(() => {

        openPage("adsPage");

        openOwnerAds();

    }, 500);

}


/* =========================================================
   ADS DASHBOARD
   ========================================================= */

function renderAdsDashboard() {

    const activeAds =
        state.ads.filter(
            ad => ad.status === "active"
        ).length;


    const purchasedAds =
        state.purchasedAds.length;


    const orderedMembers =
        state.purchasedAds.reduce(
            (total, ad) =>
                total + Number(ad.members || 0),
            0
        );


    setText(
        "activeAdsCount",
        formatNumber(activeAds)
    );


    setText(
        "purchasedAdsCount",
        formatNumber(purchasedAds)
    );


    setText(
        "orderedMembersCount",
        formatNumber(orderedMembers)
    );


    setText(
        "profilePurchasedAds",
        formatNumber(purchasedAds)
    );


    setText(
        "memberCount",
        formatNumber(orderedMembers)
    );


    setText(
        "campaignCount",
        formatNumber(activeAds)
    );

}


/* =========================================================
   AD HISTORY
   ========================================================= */

function renderAdHistory() {

    const container =
        document.getElementById("adHistory");

    if (!container) {
        return;
    }


    container.innerHTML = "";


    if (!state.purchasedAds.length) {

        container.innerHTML = `
            <div class="empty-state">
                هنوز تبلیغی ثبت نکرده‌اید.
            </div>
        `;

        return;

    }


    state.purchasedAds
        .slice()
        .reverse()
        .forEach(ad => {

            const item =
                document.createElement("div");

            item.className =
                "ad-history-item";


            item.innerHTML = `

                <div>

                    <strong>
                        ${escapeHTML(ad.title)}
                    </strong>

                    <small>
                        ${escapeHTML(ad.channel)}
                    </small>

                </div>

                <div>

                    <b>
                        ${formatNumber(ad.members)} ممبر
                    </b>

                    <small>
                        ${formatNumber(ad.price)} تومان
                    </small>

                </div>

            `;


            container.appendChild(item);

        });

}


/* =========================================================
   DONER ADS
   ========================================================= */

function renderDonerAds() {

    const container =
        document.getElementById("donerAdsList");

    if (!container) {
        return;
    }


    container.innerHTML = "";


    state.ads
        .filter(ad => ad.status === "active")
        .forEach(ad => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "doner-ad-item";


            button.innerHTML = `

                <div>

                    <strong>
                        ${escapeHTML(ad.title)}
                    </strong>

                    <small>
                        ${escapeHTML(ad.channel)}
                    </small>

                </div>

                <span>
                    +${formatNumber(ad.members * 1500)} تومان
                </span>

            `;


            button.addEventListener(
                "click",
                () => openDonerDetail(ad.id)
            );


            container.appendChild(button);

        });

}


/* =========================================================
   DONER DETAIL
   ========================================================= */

function openDonerDetail(id) {

    const ad =
        state.ads.find(
            item => item.id === id
        );


    if (!ad) {
        return;
    }


    openPage("donerDetailPage");


    const container =
        document.getElementById("donerDetail");

    if (!container) {
        return;
    }


    container.innerHTML = `

        <div class="doner-detail-card">

            <span>
                ${escapeHTML(ad.category)}
            </span>

            <h2>
                ${escapeHTML(ad.title)}
            </h2>

            <p>
                کانال:
                ${escapeHTML(ad.channel)}
            </p>

            <p>
                تعداد ممبر:
                ${formatNumber(ad.members)}
            </p>

            <strong>
                درآمد هر Join:
                ۱٬۵۰۰ تومان
            </strong>

            <button
                type="button"
                class="reservation-submit"
                onclick="joinDonerAd(${ad.id})"
            >
                دریافت لینک و شرکت
            </button>

        </div>

    `;

}


/* =========================================================
   DONER JOIN
   ========================================================= */

function joinDonerAd(id) {

    const ad =
        state.ads.find(
            item => item.id === id
        );


    if (!ad) {
        return;
    }


    const income = 1500;


    state.wallet += income;


    saveState();

    updateWallet();


    toast(
        `Join ثبت شد و ${formatNumber(income)} تومان به کیف پول اضافه شد.`
    );

}


/* =========================================================
   WALLET
   ========================================================= */

function updateWallet() {

    setText(
        "walletBalance",
        formatNumber(state.wallet)
    );


    setText(
        "topWalletBalance",
        formatNumber(state.wallet)
    );


    setText(
        "acceptedIncome",
        `+${formatNumber(state.wallet)}`
    );

}


/* =========================================================
   WITHDRAW
   ========================================================= */

function withdraw() {

    if (state.wallet <= 0) {

        toast(
            "موجودی قابل برداشت ندارید."
        );

        return;

    }


    const amount =
        prompt(
            `مبلغ برداشت را وارد کنید:\nموجودی: ${formatNumber(state.wallet)} تومان`
        );


    if (!amount) {
        return;
    }


    const value =
        Number(amount);


    if (
        !Number.isFinite(value) ||
        value <= 0
    ) {

        toast("مبلغ وارد شده صحیح نیست.");

        return;

    }


    if (value > state.wallet) {

        toast("موجودی کافی نیست.");

        return;

    }


    state.wallet -= value;


    saveState();

    updateWallet();


    toast(
        "درخواست برداشت ثبت شد."
    );

}


/* =========================================================
   PROFILE
   ========================================================= */

function updateProfile() {

    setText(
        "profilePurchasedAds",
        formatNumber(state.purchasedAds.length)
    );


    const members =
        state.purchasedAds.reduce(
            (total, ad) =>
                total + Number(ad.members || 0),
            0
        );


    setText(
        "memberCount",
        formatNumber(members)
    );


    setText(
        "campaignCount",
        formatNumber(
            state.ads.filter(
                ad => ad.status === "active"
            ).length
        )
    );


    setText(
        "profileAvatar",
        state.profileSymbol
    );

}


/* =========================================================
   PROFILE SYMBOL
   ========================================================= */

function selectProfileSymbol(button) {

    document
        .querySelectorAll(".profile-symbol")
        .forEach(item => {

            item.classList.remove("selected");

        });


    button.classList.add("selected");


    state.profileSymbol =
        button.dataset.symbol ||
        button.textContent.trim();


    setText(
        "profileAvatar",
        state.profileSymbol
    );


    setText(
        "avatar",
        state.profileSymbol
    );


    saveState();

}


/* =========================================================
   ACHIEVEMENTS
   ========================================================= */

function selectAchievement(button) {

    document
        .querySelectorAll(".achievement-item")
        .forEach(item => {

            item.classList.remove("selected");

        });


    button.classList.add("selected");


    state.selectedAchievement =
        button.dataset.achievement;


    toast(
        `دستاورد «${button.querySelector("strong")?.textContent || ""}» انتخاب شد.`
    );

}


/* =========================================================
   TOURNAMENT LEVEL
   ========================================================= */

function setupTournamentLevels() {

    const levels =
        document.querySelectorAll(
            ".level-item"
        );


    levels.forEach(level => {

        level.addEventListener(
            "click",
            () => {

                const value =
                    Number(level.dataset.level);

                state.activeLevel = value;


                levels.forEach(item => {

                    item.classList.toggle(
                        "active",
                        Number(item.dataset.level) <= value
                    );

                });

            }
        );

    });

}


/* =========================================================
   ADMIN
   ========================================================= */

function isAdmin() {

    const userId =
        tg?.initDataUnsafe?.user?.id;


    /*
       برای نسخه واقعی، این مقدار باید
       از سرور بررسی شود.
    */

    const adminIds = [

        /*
           123456789
        */

    ];


    return adminIds.includes(
        Number(userId)
    );

}


/* =========================================================
   ADMIN PAGE
   ========================================================= */

function renderAdmin() {

    if (!isAdmin()) {

        toast(
            "شما دسترسی ادمین ندارید."
        );

        openPage("homePage");

        return;

    }


    const active =
        state.ads.filter(
            ad => ad.status === "active"
        ).length;


    const pending =
        state.purchasedAds.filter(
            ad => ad.status === "pending"
        ).length;


    setText(
        "adminActiveAds",
        active
    );


    setText(
        "adminPendingAds",
        pending
    );


    setText(
        "adminChannelsCount",
        state.channels.length
    );


    setText(
        "adminUsersCount",
        1
    );


    renderAdminAds();

    renderAdminChannels();

}


/* =========================================================
   ADMIN ADS
   ========================================================= */

function renderAdminAds() {

    const container =
        document.getElementById(
            "adminAdsList"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    state.purchasedAds.forEach(ad => {

        const item =
            document.createElement("div");

        item.className =
            "admin-list-item";


        item.innerHTML = `

            <div>

                <strong>
                    ${escapeHTML(ad.title)}
                </strong>

                <small>
                    ${escapeHTML(ad.channel)}
                    -
                    ${formatNumber(ad.members)} ممبر
                </small>

            </div>

            <div class="admin-actions">

                <button
                    type="button"
                    class="admin-approve"
                    onclick="approveAdminAdById(${ad.id})"
                >
                    تایید
                </button>

                <button
                    type="button"
                    class="admin-reject"
                    onclick="rejectAdminAdById(${ad.id})"
                >
                    رد
                </button>

            </div>

        `;


        container.appendChild(item);

    });

}


/* =========================================================
   APPROVE ADMIN AD
   ========================================================= */

function approveAdminAd(button) {

    const item =
        button.closest(
            ".admin-list-item"
        );


    item?.remove();

    toast("تبلیغ تایید شد.");

}


/* =========================================================
   REJECT ADMIN AD
   ========================================================= */

function rejectAdminAd(button) {

    const item =
        button.closest(
            ".admin-list-item"
        );


    item?.remove();

    toast("تبلیغ رد شد.");

}


/* =========================================================
   APPROVE BY ID
   ========================================================= */

function approveAdminAdById(id) {

    const ad =
        state.purchasedAds.find(
            item => item.id === id
        );


    if (!ad) {
        return;
    }


    ad.status = "approved";


    saveState();

    renderAdmin();

    toast("تبلیغ تایید شد.");

}


/* =========================================================
   REJECT BY ID
   ========================================================= */

function rejectAdminAdById(id) {

    const index =
        state.purchasedAds.findIndex(
            item => item.id === id
        );


    if (index === -1) {
        return;
    }


    state.purchasedAds.splice(
        index,
        1
    );


    saveState();

    renderAdmin();

    toast("تبلیغ رد شد.");

}


/* =========================================================
   ADMIN CHANNEL
   ========================================================= */

function renderAdminChannels() {

    const container =
        document.getElementById(
            "adminChannelsList"
        );


    if (!container) {
        return;
    }


    container.innerHTML = "";


    state.channels.forEach(channel => {

        const item =
            document.createElement("div");

        item.className =
            "admin-list-item";


        item.innerHTML = `

            <div>

                <strong>
                    ${escapeHTML(channel.name)}
                </strong>

                <small>
                    ${escapeHTML(channel.username)}
                </small>

            </div>

            <button
                type="button"
                class="admin-manage-button"
                onclick="manageAdminChannel(this)"
            >
                مدیریت
            </button>

        `;


        container.appendChild(item);

    });

}


function manageAdminChannel(button) {

    toast("مدیریت کانال در نسخه بعدی فعال می‌شود.");

}


function openAdminUsers() {

    toast("بخش مدیریت کاربران در حال آماده‌سازی است.");

}


function openAdminReports() {

    toast("بخش گزارش‌ها در حال آماده‌سازی است.");

}


function openAdminSettings() {

    toast("تنظیمات سیستم در حال آماده‌سازی است.");

}


/* =========================================================
   STORAGE
   ========================================================= */

function saveState() {

    try {

        localStorage.setItem(
            "jg_app_state",
            JSON.stringify({

                wallet:
                    state.wallet,

                profileSymbol:
                    state.profileSymbol,

                purchasedAds:
                    state.purchasedAds,

                channels:
                    state.channels

            })
        );

    } catch (error) {

        console.warn(
            "Storage error:",
            error
        );

    }

}


function loadState() {

    try {

        const saved =
            localStorage.getItem(
                "jg_app_state"
            );


        if (!saved) {
            return;
        }


        const data =
            JSON.parse(saved);


        if (
            typeof data.wallet === "number"
        ) {

            state.wallet =
                data.wallet;

        }


        if (
            typeof data.profileSymbol === "string"
        ) {

            state.profileSymbol =
                data.profileSymbol;

        }


        if (
            Array.isArray(data.purchasedAds)
        ) {

            state.purchasedAds =
                data.purchasedAds;

        }


        if (
            Array.isArray(data.channels)
        ) {

            state.channels =
                data.channels;

        }

    } catch (error) {

        console.warn(
            "Could not load state:",
            error
        );

    }

}


/* =========================================================
   TOAST
   ========================================================= */

function toast(message) {

    let element =
        document.getElementById(
            "jgToast"
        );


    if (!element) {

        element =
            document.createElement("div");

        element.id =
            "jgToast";

        element.className =
            "jg-toast";

        document.body.appendChild(
            element
        );

    }


    element.textContent =
        message;


    element.classList.add(
        "show"
    );


    clearTimeout(
        window.jgToastTimer
    );


    window.jgToastTimer =
        setTimeout(() => {

            element.classList.remove(
                "show"
            );

        }, 3000);

}


/* =========================================================
   HELPERS
   ========================================================= */

function setText(id, value) {

    const element =
        document.getElementById(id);


    if (element) {
        element.textContent =
            value ?? "";
    }

}


function formatNumber(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "۰";
    }


    const number =
        Number(value);


    if (!Number.isFinite(number)) {
        return "۰";
    }


    return number.toLocaleString(
        "fa-IR"
    );

}


function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}


/* =========================================================
   INITIALIZE
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadState();

        loadTelegramUser();

        updateWallet();

        updateProfile();

        renderAdsDashboard();

        renderChannels();

        setupTournamentLevels();

        validateStep1();

        validateReservationStep3();


        /*
           صفحه اولیه
        */

        openPage("homePage");

    }
);