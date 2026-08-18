// ============================================================
// JAGUAR MINI APP
// VERSION 1
// ============================================================


// ============================================================
// CONFIG
// ============================================================
//
// برای تغییر اعداد و اطلاعات اصلی، فقط این قسمت را تغییر بده.
// ============================================================

const CONFIG = {

    // -------------------------
    // لینک‌ها
    // -------------------------

    SUPPORT_URL:
        "https://t.me/Jaguarsopportsbot",

    CHANNEL_URL:
        "https://t.me/Jaguarroom",


    // -------------------------
    // کیف پول
    // -------------------------

    BALANCE:
        440640,

    TODAY_INCOME:
        81900,


    // -------------------------
    // حداقل برداشت
    // -------------------------

    MIN_WITHDRAW:
        50000,


    // -------------------------
    // آمار کاربر
    // -------------------------

    PARTICIPATED_ADS:
        2,

    REFERRED_MEMBERS:
        37,


    // -------------------------
    // تبلیغات
    // -------------------------

    CAMPAIGNS: [

        {
            id: "jaguar_1",

            name: "JAGUAR",

            description:
                "تبلیغات کانال",

            reward:
                25000,

            type:
                "عضویت کانال",

            letter:
                "J"
        },


        {
            id: "jaguar_2",

            name: "JAGUAR",

            description:
                "تبلیغات گسترده",

            reward:
                18500,

            type:
                "عضویت کانال",

            letter:
                "J"
        },


        {
            id: "jaguar_3",

            name: "JAGUAR",

            description:
                "تبلیغات کانال",

            reward:
                32000,

            type:
                "عضویت کانال",

            letter:
                "J"
        }

    ],


    // -------------------------
    // تراکنش‌ها
    // -------------------------

    TRANSACTIONS: [

        {
            title:
                "درآمد تبلیغات",

            date:
                "امروز، ۰۸:۳۲",

            amount:
                25000
        },


        {
            title:
                "درآمد تبلیغات",

            date:
                "دیروز، ۱۹:۴۰",

            amount:
                18500
        }

    ]

};


// ============================================================
// TELEGRAM
// ============================================================

const tg =
    window.Telegram?.WebApp || null;


if (tg) {

    tg.ready();

    tg.expand();


    if (typeof tg.setHeaderColor === "function") {

        tg.setHeaderColor("#080808");

    }


    if (typeof tg.setBackgroundColor === "function") {

        tg.setBackgroundColor("#080808");

    }

}


// ============================================================
// USER
// ============================================================

const telegramUser =
    tg?.initDataUnsafe?.user || null;


// ============================================================
// LOCAL DATA
// ============================================================

let userLinks =
    JSON.parse(
        localStorage.getItem(
            "jaguar_links"
        ) || "[]"
    );


let currentLanguage =
    localStorage.getItem(
        "jaguar_language"
    ) || "fa";


// ============================================================
// TRANSLATIONS
// ============================================================

const translations = {

    fa: {

        dashboard:
            "داشبورد",

        increaseIncome:
            "درآمدت را افزایش بده.",

        homeDescription:
            "از طریق تبلیغات تلگرامی درآمد کسب کن و موجودی خود را افزایش بده.",

        accountBalance:
            "موجودی حساب",

        active:
            "فعال",

        toman:
            "تومان",

        todayIncome:
            "درآمد امروز",

        advertisements:
            "تبلیغات",

        makeIncome:
            "کسب درآمد",

        wallet:
            "کیف پول",

        manageBalance:
            "مدیریت موجودی",

        newOpportunity:
            "فرصت جدید",

        activeAds:
            "تبلیغات فعال",

        adsDescription:
            "تبلیغات موجود را ببین و لینک اختصاصی بگیر.",

        recentActivities:
            "فعالیت‌های اخیر",

        viewAll:
            "مشاهده همه",

        adsDescription2:
            "یک تبلیغ را انتخاب کن و لینک اختصاصی خودت را دریافت کن.",

        myLinks:
            "لینک‌های من",

        myLinksDescription:
            "لینک‌های اختصاصی که دریافت کرده‌ای.",

        walletDescription:
            "موجودی و تراکنش‌های خود را مدیریت کن.",

        withdrawableBalance:
            "موجودی قابل برداشت",

        withdraw:
            "درخواست برداشت",

        recentTransactions:
            "تراکنش‌های اخیر",

        participatedAds:
            "تبلیغات شرکت‌کرده",

        referredMembers:
            "ممبرهای جذب‌شده",

        language:
            "زبان",

        changeLanguage:
            "تغییر زبان برنامه",

        contactUs:
            "ارتباط با JAGUAR",

        officialChannel:
            "کانال مجموعه",

        support:
            "پشتیبانی",

        enter:
            "ورود",

        telegramId:
            "شناسه تلگرام",

        accountStatus:
            "وضعیت حساب",

        network:
            "شبکه",

        closeApp:
            "خروج از Mini App",

        home:
            "خانه",

        ads:
            "تبلیغات",

        links:
            "لینک‌ها",

        profile:
            "پروفایل"

    },


    en: {

        dashboard:
            "Dashboard",

        increaseIncome:
            "Increase your income.",

        homeDescription:
            "Earn money through Telegram advertising and increase your balance.",

        accountBalance:
            "Account balance",

        active:
            "Active",

        toman:
            "Toman",

        todayIncome:
            "Today's income",

        advertisements:
            "Advertisements",

        makeIncome:
            "Make income",

        wallet:
            "Wallet",

        manageBalance:
            "Manage balance",

        newOpportunity:
            "New opportunity",

        activeAds:
            "Active advertisements",

        adsDescription:
            "View available advertisements and get your unique link.",

        recentActivities:
            "Recent activities",

        viewAll:
            "View all",

        adsDescription2:
            "Choose an advertisement and receive your unique link.",

        myLinks:
            "My links",

        myLinksDescription:
            "Your unique advertising links.",

        walletDescription:
            "Manage your balance and transactions.",

        withdrawableBalance:
            "Withdrawable balance",

        withdraw:
            "Withdraw",

        recentTransactions:
            "Recent transactions",

        participatedAds:
            "Participated advertisements",

        referredMembers:
            "Referred members",

        language:
            "Language",

        changeLanguage:
            "Change application language",

        contactUs:
            "JAGUAR Contact",

        officialChannel:
            "Official channel",

        support:
            "Support",

        enter:
            "Open",

        telegramId:
            "Telegram ID",

        accountStatus:
            "Account status",

        network:
            "Network",

        closeApp:
            "Close Mini App",

        home:
            "Home",

        ads:
            "Ads",

        links:
            "Links",

        profile:
            "Profile"

    }

};


// ============================================================
// HELPER
// ============================================================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value;

    }

}


// ============================================================
// NUMBER
// ============================================================

function formatNumber(number) {

    const value =
        Number(number);

    if (Number.isNaN(value)) {

        return "۰";

    }

    return value.toLocaleString(
        currentLanguage === "fa"
            ? "fa-IR"
            : "en-US"
    );

}


// ============================================================
// USER
// ============================================================

function setupUser() {

    if (!telegramUser) {

        setText(
            "username",
            "کاربر"
        );

        setText(
            "avatar",
            "J"
        );

        setText(
            "profileName",
            "کاربر"
        );

        setText(
            "profileAvatar",
            "J"
        );

        setText(
            "profileUsername",
            "حساب تلگرام"
        );

        setText(
            "telegramId",
            "---"
        );

        return;

    }


    // نام واقعی ثبت شده در تلگرام

    const fullName = [

        telegramUser.first_name || "",

        telegramUser.last_name || ""

    ]

        .join(" ")

        .trim();


    const name =
        fullName ||
        telegramUser.username ||
        "کاربر";


    // username واقعی

    const usernameText =
        telegramUser.username
            ? "@" + telegramUser.username
            : name;


    const letter =
        name
            .charAt(0)
            .toUpperCase();


    setText(
        "username",
        usernameText
    );


    setText(
        "avatar",
        letter
    );


    setText(
        "profileName",
        name
    );


    setText(
        "profileAvatar",
        letter
    );


    setText(
        "profileUsername",
        telegramUser.username
            ? "@" + telegramUser.username
            : "حساب تلگرام"
    );


    setText(
        "telegramId",
        telegramUser.id || "---"
    );

}


// ============================================================
// BALANCE
// ============================================================

function renderBalance() {

    setText(
        "balance",
        formatNumber(CONFIG.BALANCE)
    );


    setText(
        "walletBalance",
        formatNumber(CONFIG.BALANCE)
    );


    setText(
        "todayIncome",

        "+" +
        formatNumber(
            CONFIG.TODAY_INCOME
        ) +
        " " +
        translations[currentLanguage].toman

    );

}


// ============================================================
// PROFILE STATS
// ============================================================

function renderProfileStats() {

    setText(
        "participatedAds",

        formatNumber(
            CONFIG.PARTICIPATED_ADS
        )

    );


    setText(
        "referredMembers",

        formatNumber(
            CONFIG.REFERRED_MEMBERS
        )

    );

}


// ============================================================
// CAMPAIGNS
// ============================================================

function renderCampaigns() {

    const container =
        document.getElementById(
            "campaignsContainer"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    CONFIG.CAMPAIGNS.forEach(
        function(campaign) {

            const article =
                document.createElement(
                    "article"
                );


            article.className =
                "campaign";


            article.innerHTML = `

                <div class="campaign-top">

                    <div class="channel-avatar">
                        ${campaign.letter}
                    </div>

                    <div class="campaign-name">

                        <strong>
                            ${escapeHtml(campaign.name)}
                        </strong>

                        <small>
                            ${escapeHtml(campaign.description)}
                        </small>

                    </div>

                    <span class="available">
                        ${currentLanguage === "fa" ? "فعال" : "Active"}
                    </span>

                </div>


                <div class="campaign-info">

                    <div>

                        <small>
                            ${currentLanguage === "fa" ? "درآمد" : "Reward"}
                        </small>

                        <strong>
                            ${formatNumber(campaign.reward)}
                            ${translations[currentLanguage].toman}
                        </strong>

                    </div>


                    <div>

                        <small>
                            ${currentLanguage === "fa" ? "نوع تبلیغ" : "Type"}
                        </small>

                        <strong>
                            ${escapeHtml(campaign.type)}
                        </strong>

                    </div>

                </div>


                <button
                    class="primary-button"
                    type="button"
                >
                    ${
                        currentLanguage === "fa"
                            ? "دریافت لینک اختصاصی"
                            : "Get unique link"
                    }
                </button>

            `;


            const button =
                article.querySelector(
                    ".primary-button"
                );


            button.addEventListener(
                "click",
                function() {

                    getInviteLink(
                        campaign,
                        button
                    );

                }
            );


            container.appendChild(
                article
            );

        }
    );

}


// ============================================================
// GET INVITE LINK
// ============================================================

function getInviteLink(
    campaign,
    button
) {

    const oldLink =
        userLinks.find(
            function(item) {

                return (
                    item.channelId ===
                    campaign.id
                );

            }
        );


    button.disabled =
        true;


    button.textContent =
        currentLanguage === "fa"
            ? "در حال دریافت..."
            : "Loading...";


    setTimeout(
        function() {

            if (oldLink) {

                button.disabled =
                    false;

                showLinkPage(
                    oldLink
                );

                return;

            }


            const randomCode =
                Math.random()
                    .toString(36)
                    .substring(
                        2,
                        10
                    );


            const demoLink =
                "https://t.me/JAGUAR_" +
                randomCode;


            const newLink = {

                channelId:
                    campaign.id,

                channel:
                    campaign.name,

                reward:
                    campaign.reward,

                link:
                    demoLink

            };


            userLinks.push(
                newLink
            );


            localStorage.setItem(
                "jaguar_links",
                JSON.stringify(
                    userLinks
                )
            );


            button.disabled =
                false;


            showLinkPage(
                newLink
            );


        },
        700
    );

}


// ============================================================
// LINKS
// ============================================================

function showLinkPage(
    linkData
) {

    renderAllLinks();

    openPage(
        "linksPage"
    );

}


function renderAllLinks() {

    const container =
        document.getElementById(
            "linksContainer"
        );


    if (!container) {

        return;

    }


    if (
        userLinks.length ===
        0
    ) {

        container.innerHTML = `

            <div class="empty-state">

                <div>🔗</div>

                <strong>
                    ${
                        currentLanguage === "fa"
                            ? "هنوز لینکی نداری"
                            : "You don't have any links yet"
                    }
                </strong>

                <p>
                    ${
                        currentLanguage === "fa"
                            ? "از بخش تبلیغات لینک اختصاصی دریافت کن."
                            : "Get your unique link from advertisements."
                    }
                </p>

                <button
                    type="button"
                    onclick="openPage('adsPage')"
                >
                    ${
                        currentLanguage === "fa"
                            ? "مشاهده تبلیغات"
                            : "View advertisements"
                    }
                </button>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    userLinks.forEach(
        function(linkData) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "link-card";


            card.innerHTML = `

                <div class="link-card-top">

                    <div class="link-card-icon">
                        🔗
                    </div>

                    <div class="link-card-info">

                        <strong>
                            ${escapeHtml(linkData.channel)}
                        </strong>

                        <small>
                            ${
                                currentLanguage === "fa"
                                    ? "درآمد: "
                                    : "Reward: "
                            }

                            ${formatNumber(linkData.reward)}
                            ${translations[currentLanguage].toman}

                        </small>

                    </div>

                </div>


                <div class="link-value">
                    ${escapeHtml(linkData.link)}
                </div>


                <button
                    class="copy-link"
                    type="button"
                >
                    ${
                        currentLanguage === "fa"
                            ? "کپی لینک"
                            : "Copy link"
                    }
                </button>

            `;


            const copyButton =
                card.querySelector(
                    ".copy-link"
                );


            copyButton.addEventListener(
                "click",
                async function() {

                    const success =
                        await copyText(
                            linkData.link
                        );


                    if (success) {

                        copyButton.textContent =
                            currentLanguage === "fa"
                                ? "✓ لینک کپی شد"
                                : "✓ Copied";


                        setTimeout(
                            function() {

                                copyButton.textContent =
                                    currentLanguage === "fa"
                                        ? "کپی لینک"
                                        : "Copy link";

                            },
                            1800
                        );

                    }

                }
            );


            container.appendChild(
                card
            );

        }
    );

}


// ============================================================
// TRANSACTIONS
// ============================================================

function renderTransactions() {

    const container =
        document.getElementById(
            "transactionList"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    CONFIG.TRANSACTIONS.forEach(
        function(transaction) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "transaction";


            item.innerHTML = `

                <div class="transaction-icon">
                    +
                </div>

                <div class="transaction-info">

                    <strong>
                        ${escapeHtml(transaction.title)}
                    </strong>

                    <small>
                        ${escapeHtml(transaction.date)}
                    </small>

                </div>

                <strong class="transaction-amount">
                    +${formatNumber(transaction.amount)}
                </strong>

            `;


            container.appendChild(
                item
            );

        }
    );

}


// ============================================================
// ACTIVITY
// ============================================================

function renderActivities() {

    const container =
        document.getElementById(
            "activityList"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    CONFIG.TRANSACTIONS
        .slice(0, 5)
        .forEach(
            function(item) {

                const activity =
                    document.createElement(
                        "div"
                    );


                activity.className =
                    "activity";


                activity.innerHTML = `

                    <div class="activity-icon">
                        ✓
                    </div>

                    <div class="activity-info">

                        <strong>
                            ${escapeHtml(item.title)}
                        </strong>

                        <small>
                            ${escapeHtml(item.date)}
                        </small>

                    </div>

                    <strong class="income">
                        +${formatNumber(item.amount)}
                    </strong>

                `;


                container.appendChild(
                    activity
                );

            }
        );

}


// ============================================================
// WITHDRAW
// ============================================================

function withdraw() {

    const amount =
        prompt(
            currentLanguage === "fa"
                ? `مبلغ برداشت را وارد کن.\nحداقل برداشت: ${formatNumber(CONFIG.MIN_WITHDRAW)} تومان`
                : `Enter withdrawal amount.\nMinimum: ${formatNumber(CONFIG.MIN_WITHDRAW)} Toman`
        );


    if (
        amount === null
    ) {

        return;

    }


    const normalized =
        amount
            .replace(
                /,/g,
                ""
            )
            .replace(
                /٬/g,
                ""
            );


    const value =
        Number(normalized);


    if (
        !Number.isFinite(value) ||
        value <= 0
    ) {

        showMessage(
            currentLanguage === "fa"
                ? "مبلغ وارد شده صحیح نیست."
                : "Invalid amount."
        );

        return;

    }


    if (
        value <
        CONFIG.MIN_WITHDRAW
    ) {

        showMessage(
            currentLanguage === "fa"
                ? `حداقل مبلغ برداشت ${formatNumber(CONFIG.MIN_WITHDRAW)} تومان است.`
                : `Minimum withdrawal is ${formatNumber(CONFIG.MIN_WITHDRAW)} Toman.`
        );

        return;

    }


    if (
        value >
        CONFIG.BALANCE
    ) {

        showMessage(
            currentLanguage === "fa"
                ? "مبلغ برداشت بیشتر از موجودی شماست."
                : "Withdrawal amount exceeds your balance."
        );

        return;

    }


    const request = {

        userId:
            telegramUser?.id || null,

        username:
            telegramUser?.username
                ? "@" +
                  telegramUser.username
                : null,

        name:
            telegramUser
                ? [
                    telegramUser.first_name || "",
                    telegramUser.last_name || ""
                ]
                    .join(" ")
                    .trim()
                : "Unknown",

        amount:
            value,

        createdAt:
            new Date().toISOString()

    };


    console.log(
        "WITHDRAW REQUEST:",
        request
    );


    /*
        این قسمت بعداً به Backend وصل می‌شود.

        مثال:

        fetch(API_URL + "/withdraw", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });
    */


    showMessage(
        currentLanguage === "fa"
            ? "درخواست برداشت شما ثبت شد و پس از بررسی پرداخت می‌شود."
            : "Your withdrawal request has been submitted and will be paid after review."
    );

}


// ============================================================
// MESSAGE
// ============================================================

function showMessage(message) {

    if (
        tg &&
        typeof tg.showAlert ===
        "function"
    ) {

        tg.showAlert(
            message
        );

    } else {

        alert(
            message
        );

    }

}


// ============================================================
// LANGUAGE
// ============================================================

function toggleLanguage() {

    currentLanguage =
        currentLanguage === "fa"
            ? "en"
            : "fa";


    localStorage.setItem(
        "jaguar_language",
        currentLanguage
    );


    applyLanguage();

}


function applyLanguage() {

    const lang =
        translations[
            currentLanguage
        ];


    document.documentElement.lang =
        currentLanguage === "fa"
            ? "fa"
            : "en";


    document.documentElement.dir =
        currentLanguage === "fa"
            ? "rtl"
            : "ltr";


    document.body.classList.toggle(
        "english",
        currentLanguage === "en"
    );


    document
        .querySelectorAll(
            "[data-i18n]"
        )
        .forEach(
            function(element) {

                const key =
                    element.dataset.i18n;


                if (
                    lang[key]
                ) {

                    element.textContent =
                        lang[key];

                }

            }
        );


    setText(
        "currentLanguage",

        currentLanguage === "fa"
            ? "فارسی"
            : "English"
    );


    setText(
        "languageButton",

        currentLanguage === "fa"
            ? "English"
            : "فارسی"
    );


    renderBalance();

    renderCampaigns();

    renderTransactions();

    renderActivities();

    renderAllLinks();

}


// ============================================================
// TELEGRAM LINKS
// ============================================================

function openTelegramLink(
    url
) {

    if (
        tg &&
        typeof tg.openTelegramLink ===
        "function"
    ) {

        tg.openTelegramLink(
            url
        );

        return;

    }


    window.open(
        url,
        "_blank"
    );

}


// ============================================================
// PAGE SYSTEM
// ============================================================

let currentPage =
    "homePage";


function openPage(
    pageId
) {

    document
        .querySelectorAll(
            ".page"
        )
        .forEach(
            function(page) {

                page.classList.remove(
                    "active"
                );

            }
        );


    const target =
        document.getElementById(
            pageId
        );


    if (!target) {

        return;

    }


    target.classList.add(
        "active"
    );


    currentPage =
        pageId;


    document
        .querySelectorAll(
            ".nav-item"
        )
        .forEach(
            function(item) {

                item.classList.remove(
                    "active"
                );

            }
        );


    const activeNav =
        document.querySelector(
            `[data-page="${pageId}"]`
        );


    if (activeNav) {

        activeNav.classList.add(
            "active"
        );

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    if (
        tg?.BackButton
    ) {

        if (
            pageId ===
            "homePage"
        ) {

            tg.BackButton.hide();

        } else {

            tg.BackButton.show();

        }

    }

}


// ============================================================
// BACK BUTTON
// ============================================================

if (
    tg?.BackButton
) {

    tg.BackButton.onClick(
        function() {

            if (
                currentPage !==
                "homePage"
            ) {

                openPage(
                    "homePage"
                );

            } else {

                tg.close();

            }

        }
    );

}


// ============================================================
// COPY
// ============================================================

async function copyText(
    text
) {

    try {

        if (
            navigator.clipboard &&
            navigator.clipboard.writeText
        ) {

            await navigator.clipboard.writeText(
                text
            );

        } else {

            const textarea =
                document.createElement(
                    "textarea"
                );


            textarea.value =
                text;


            textarea.style.position =
                "fixed";


            textarea.style.left =
                "-9999px";


            document.body.appendChild(
                textarea
            );


            textarea.select();


            document.execCommand(
                "copy"
            );


            textarea.remove();

        }


        showMessage(
            currentLanguage === "fa"
                ? "لینک با موفقیت کپی شد."
                : "Link copied successfully."
        );


        return true;

    } catch (error) {

        console.error(
            error
        );


        showMessage(
            currentLanguage === "fa"
                ? "کپی لینک انجام نشد."
                : "Could not copy the link."
        );


        return false;

    }

}


// ============================================================
// SECURITY
// ============================================================

function escapeHtml(
    value
) {

    return String(value)

        .replaceAll(
            "&",
            "&amp;"
        )

        .replaceAll(
            "<",
            "&lt;"
        )

        .replaceAll(
            ">",
            "&gt;"
        )

        .replaceAll(
            '"',
            "&quot;"
        )

        .replaceAll(
            "'",
            "&#039;"
        );

}


// ============================================================
// CLOSE
// ============================================================

function closeApp() {

    if (tg) {

        tg.close();

    } else {

        alert(
            "این قابلیت فقط داخل Telegram فعال است."
        );

    }

}


// ============================================================
// INITIALIZE
// ============================================================

function initializeApp() {

    setupUser();

    renderBalance();

    renderProfileStats();

    renderCampaigns();

    renderTransactions();

    renderActivities();

    renderAllLinks();

    applyLanguage();

    openPage(
        "homePage"
    );

}


initializeApp();