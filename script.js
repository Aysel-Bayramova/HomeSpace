
// =====================================
// HOMESPACE - DAŞINMAZ ƏMLAK PLATFORMASI
// =====================================

// ƏMLAK MƏLUMATLARI

const defaultProperties = [
    {
        id: 1,
        title: "Müasir 3 otaqlı mənzil",
        city: "Bakı",
        type: "Mənzil",
        operation: "sale",
        price: 185000,
        rooms: 3,
        area: 120,
        location: "Bakı, Nəsimi rayonu",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        description: "Müasir dizaynlı, geniş və işıqlı mənzil. Mənzil rahat yaşayış üçün bütün şəraitə malikdir."
    },
    {
        id: 2,
        title: "Geniş və işıqlı mənzil",
        city: "Sumqayıt",
        type: "Mənzil",
        operation: "sale",
        price: 98000,
        rooms: 2,
        area: 85,
        location: "Sumqayıt, 9-cu mikrorayon",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
        description: "Rahat yerləşməsi və gözəl interyeri ilə seçilən iki otaqlı mənzil."
    },
    {
        id: 3,
        title: "Lüks bağ evi",
        city: "Bakı",
        type: "Villa",
        operation: "rent",
        price: 1200,
        rooms: 5,
        area: 250,
        location: "Bakı, Mərdəkan",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        description: "Geniş həyəti, müasir interyeri və rahat otaqları olan villa."
    },
    {
        id: 4,
        title: "Rahat 2 otaqlı mənzil",
        city: "Gəncə",
        type: "Mənzil",
        operation: "rent",
        price: 400,
        rooms: 2,
        area: 75,
        location: "Gəncə şəhəri",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
        description: "Şəhərin əlverişli ərazisində yerləşən rahat mənzil."
    },
    {
        id: 5,
        title: "Geniş həyət evi",
        city: "Bakı",
        type: "Həyət evi",
        operation: "sale",
        price: 230000,
        rooms: 4,
        area: 180,
        location: "Bakı, Binəqədi",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
        description: "Ailəvi yaşayış üçün uyğun, geniş həyəti olan həyət evi."
    },
    {
        id: 6,
        title: "Dəniz mənzərəli mənzil",
        city: "Sumqayıt",
        type: "Mənzil",
        operation: "rent",
        price: 650,
        rooms: 3,
        area: 110,
        location: "Sumqayıt, Bulvar",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
        description: "Dəniz mənzərəli, geniş və işıqlı üç otaqlı mənzil."
    }
];

// ƏLAVƏ EDİLƏN ELANLARI YADDA SAXLAMA

let properties = [];

try {
    const savedProperties = localStorage.getItem("homespaceProperties");
    properties = savedProperties
        ? JSON.parse(savedProperties)
        : defaultProperties;

    if (!Array.isArray(properties)) {
        properties = defaultProperties;
    }
} catch (error) {
    properties = defaultProperties;
}

function saveProperties() {
    try {
        localStorage.setItem(
            "homespaceProperties",
            JSON.stringify(properties)
        );
    } catch (error) {
        console.error("Elanları yadda saxlamaq mümkün olmadı:", error);
    }
}

// HTML-DƏ TƏHLÜKƏSİZ MƏTN GÖSTƏRİLMƏSİ

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}

// QİYMƏT FORMATLAMASI

function formatPrice(price) {
    return Number(price).toLocaleString("az-AZ") + " AZN";
}

// ƏMLAK ELANLARINI GÖSTƏRMƏK

function displayProperties(list) {
    const propertyList = document.getElementById("propertyList");
    const noResults = document.getElementById("noResults");

    propertyList.innerHTML = "";

    if (list.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    list.forEach(property => {
        const operationText =
            property.operation === "sale" ? "Satılır" : "Kirayə";

        const card = document.createElement("div");
        card.className = "property-card";

        card.innerHTML = `
            <div class="property-image">
                <img src="${escapeHTML(property.image)}"
                     alt="${escapeHTML(property.title)}"
                     onerror="this.src='https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'">

                <span class="property-tag">${operationText}</span>
            </div>

            <div class="property-info">
                <div class="property-price">
                    ${formatPrice(property.price)}
                </div>

                <h3>${escapeHTML(property.title)}</h3>

                <p class="property-location">
                    📍 ${escapeHTML(property.location)}
                </p>

                <div class="property-details">
                    <span>🛏 ${property.rooms} otaq</span>
                    <span>📐 ${property.area} m²</span>
                    <span>${escapeHTML(property.type)}</span>
                </div>

                <button class="detail-btn"
                        onclick="showDetails(${Number(property.id)})">
                    Ətraflı məlumat →
                </button>
            </div>
        `;

        propertyList.appendChild(card);
    });
}

// AXTARIŞ VƏ FİLTRLƏMƏ

function searchProperties() {
    const operation = document.getElementById("operation").value;
    const city = document.getElementById("city").value;
    const type = document.getElementById("type").value;

    const filteredProperties = properties.filter(property => {
        const matchesOperation =
            operation === "all" || property.operation === operation;

        const matchesCity =
            city === "all" || property.city === city;

        const matchesType =
            type === "all" || property.type === type;

        return matchesOperation && matchesCity && matchesType;
    });

    displayProperties(filteredProperties);
}

document.getElementById("searchBtn").addEventListener("click", function() {
    searchProperties();

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });
});

// ELAN YERLƏŞDİRMƏ FORMASINI AÇMAQ

function showAddForm() {
    document.getElementById("propertyModal").style.display = "flex";
    document.body.style.overflow = "hidden";
}

// ELAN FORMASINI BAĞLAMAQ

function closeAddForm() {
    document.getElementById("propertyModal").style.display = "none";
    document.body.style.overflow = "";
}

// YENİ ELAN ƏLAVƏ ETMƏK

document.getElementById("propertyForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const newProperty = {
        id: Date.now(),

        title: document.getElementById("title").value.trim(),

        city: document.getElementById("newCity").value,

        type: document.getElementById("newType").value,

        operation: document.getElementById("newOperation").value,

        price: Number(document.getElementById("newPrice").value),

        rooms: Number(document.getElementById("newRooms").value),

        area: Number(document.getElementById("newArea").value),

        location: document.getElementById("newLocation").value.trim(),

        image: document.getElementById("newImage").value.trim() ||
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",

        description: document.getElementById("newDescription").value.trim()
    };

    if (
        !newProperty.title ||
        !newProperty.location ||
        !newProperty.description ||
        newProperty.price <= 0 ||
        newProperty.rooms <= 0 ||
        newProperty.area <= 0
    ) {
        alert("Zəhmət olmasa bütün məlumatları düzgün daxil edin.");
        return;
    }

    properties.unshift(newProperty);

    saveProperties();

    // Yeni elanları göstərmək
    document.getElementById("operation").value = "all";
    document.getElementById("city").value = "all";
    document.getElementById("type").value = "all";

    displayProperties(properties);

    closeAddForm();

    document.getElementById("propertyForm").reset();

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

    alert("Elanınız uğurla əlavə edildi!");
});

// ƏMLAK HAQQINDA ƏTRAFLI MƏLUMAT

function showDetails(id) {
    const property = properties.find(item => item.id === id);

    if (!property) {
        alert("Əmlak haqqında məlumat tapılmadı.");
        return;
    }

    const operationText =
        property.operation === "sale" ? "Satılır" : "Kirayə verilir";

    const detailContent = document.getElementById("detailContent");

    detailContent.innerHTML = `
        <p class="subtitle">HOMESPACE ƏMLAK ELANI</p>

        <h2>${escapeHTML(property.title)}</h2>

        <img class="detail-image"
             src="${escapeHTML(property.image)}"
             alt="${escapeHTML(property.title)}"
             onerror="this.src='https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'">

        <div class="detail-price">
            ${formatPrice(property.price)}
        </div>

        <p><strong>${operationText}</strong></p>

        <div class="detail-data">
            <div>📍 Şəhər: ${escapeHTML(property.city)}</div>
            <div>🏠 Növ: ${escapeHTML(property.type)}</div>
            <div>🛏 Otaq: ${property.rooms}</div>
            <div>📐 Sahə: ${property.area} m²</div>
        </div>

        <p><strong>Ünvan:</strong> ${escapeHTML(property.location)}</p>

        <p class="detail-description">
            <strong>Əmlak haqqında:</strong><br>
            ${escapeHTML(property.description)}
        </p>

        <a class="detail-contact" href="#contact"
           onclick="closeDetail()">
            Əlaqə bölməsinə keç →
        </a>
    `;

    document.getElementById("detailModal").style.display = "flex";
    document.body.style.overflow = "hidden";
}

// ƏTRAFLI MƏLUMAT PƏNCƏRƏSİNİ BAĞLAMAQ

function closeDetail() {
    document.getElementById("detailModal").style.display = "none";
    document.body.style.overflow = "";
}

// MODALIN KƏNARINA KLİKLƏDİKDƏ BAĞLANMASI

document.getElementById("propertyModal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeAddForm();
    }
});

document.getElementById("detailModal").addEventListener("click", function(e) {
    if (e.target === this) {
        closeDetail();
    }
});

// ESC DÜYMƏSİ İLƏ PƏNCƏRƏNİ BAĞLAMAQ

document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeAddForm();
        closeDetail();
    }
});

// ƏLAQƏ FORMASI

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Zəhmət olmasa bütün xanaları doldurun.");
        return;
    }

    alert(
        "Təşəkkür edirik, " + name +
        "! Mesajınız demo rejimində qəbul edildi."
    );

    document.getElementById("contactForm").reset();
});

// SAYT AÇILDIQDA ELANLARI GÖSTƏRMƏK

displayProperties(properties);
