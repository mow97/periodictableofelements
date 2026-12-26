const rawElements = `
H|Hydrogen|1.008
He|Helium|4.0026
Li|Lithium|6.94
Be|Beryllium|9.0122
B|Boron|10.81
C|Carbon|12.011
N|Nitrogen|14.007
O|Oxygen|15.999
F|Fluorine|18.998
Ne|Neon|20.180
Na|Sodium|22.990
Mg|Magnesium|24.305
Al|Aluminum|26.982
Si|Silicon|28.085
P|Phosphorus|30.974
S|Sulfur|32.06
Cl|Chlorine|35.45
Ar|Argon|39.948
K|Potassium|39.098
Ca|Calcium|40.078
Sc|Scandium|44.956
Ti|Titanium|47.867
V|Vanadium|50.942
Cr|Chromium|51.996
Mn|Manganese|54.938
Fe|Iron|55.845
Co|Cobalt|58.933
Ni|Nickel|58.693
Cu|Copper|63.546
Zn|Zinc|65.38
Ga|Gallium|69.723
Ge|Germanium|72.630
As|Arsenic|74.922
Se|Selenium|78.971
Br|Bromine|79.904
Kr|Krypton|83.798
Rb|Rubidium|85.468
Sr|Strontium|87.62
Y|Yttrium|88.906
Zr|Zirconium|91.224
Nb|Niobium|92.906
Mo|Molybdenum|95.95
Tc|Technetium|[98]
Ru|Ruthenium|101.07
Rh|Rhodium|102.91
Pd|Palladium|106.42
Ag|Silver|107.87
Cd|Cadmium|112.41
In|Indium|114.82
Sn|Tin|118.71
Sb|Antimony|121.76
Te|Tellurium|127.60
I|Iodine|126.90
Xe|Xenon|131.29
Cs|Cesium|132.91
Ba|Barium|137.33
La|Lanthanum|138.91
Ce|Cerium|140.12
Pr|Praseodymium|140.91
Nd|Neodymium|144.24
Pm|Promethium|[145]
Sm|Samarium|150.36
Eu|Europium|151.96
Gd|Gadolinium|157.25
Tb|Terbium|158.93
Dy|Dysprosium|162.50
Ho|Holmium|164.93
Er|Erbium|167.26
Tm|Thulium|168.93
Yb|Ytterbium|173.05
Lu|Lutetium|174.97
Hf|Hafnium|178.49
Ta|Tantalum|180.95
W|Tungsten|183.84
Re|Rhenium|186.21
Os|Osmium|190.23
Ir|Iridium|192.22
Pt|Platinum|195.08
Au|Gold|196.97
Hg|Mercury|200.59
Tl|Thallium|204.38
Pb|Lead|207.2
Bi|Bismuth|208.98
Po|Polonium|[209]
At|Astatine|[210]
Rn|Radon|[222]
Fr|Francium|[223]
Ra|Radium|[226]
Ac|Actinium|[227]
Th|Thorium|232.04
Pa|Protactinium|231.04
U|Uranium|238.03
Np|Neptunium|[237]
Pu|Plutonium|[244]
Am|Americium|[243]
Cm|Curium|[247]
Bk|Berkelium|[247]
Cf|Californium|[251]
Es|Einsteinium|[252]
Fm|Fermium|[257]
Md|Mendelevium|[258]
No|Nobelium|[259]
Lr|Lawrencium|[266]
Rf|Rutherfordium|[267]
Db|Dubnium|[268]
Sg|Seaborgium|[269]
Bh|Bohrium|[270]
Hs|Hassium|[277]
Mt|Meitnerium|[278]
Ds|Darmstadtium|[281]
Rg|Roentgenium|[282]
Cn|Copernicium|[285]
Nh|Nihonium|[286]
Fl|Flerovium|[289]
Mc|Moscovium|[290]
Lv|Livermorium|[293]
Ts|Tennessine|[294]
Og|Oganesson|[294]
`.trim().split("\n").map((line, index) => {
    const [symbol, name, mass] = line.split("|");
    return { number: index + 1, symbol, name, mass };
});

const categories = [
    { id: "alkali", name: "Alkali metals", color: "#fb7185", elements: [3, 11, 19, 37, 55, 87] },
    { id: "alkaline-earth", name: "Alkaline earth metals", color: "#fb923c", elements: [4, 12, 20, 38, 56, 88] },
    { id: "transition", name: "Transition metals", color: "#fbbf24", elements: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 72, 73, 74, 75, 76, 77, 78, 79, 80, 104, 105, 106, 107, 108, 109, 110, 111, 112] },
    { id: "post-transition", name: "Post-transition metals", color: "#a3e635", elements: [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116] },
    { id: "metalloid", name: "Metalloids", color: "#34d399", elements: [5, 14, 32, 33, 51, 52] },
    { id: "nonmetal", name: "Other nonmetals", color: "#2dd4bf", elements: [1, 6, 7, 8, 15, 16, 34] },
    { id: "halogen", name: "Halogens", color: "#38bdf8", elements: [9, 17, 35, 53, 85, 117] },
    { id: "noble-gas", name: "Noble gases", color: "#818cf8", elements: [2, 10, 18, 36, 54, 86, 118] },
    { id: "lanthanoid", name: "Lanthanides", color: "#c084fc", elements: Array.from({ length: 15 }, (_, index) => index + 57) },
    { id: "actinoid", name: "Actinides", color: "#e879f9", elements: Array.from({ length: 15 }, (_, index) => index + 89) }
];

const categoryByNumber = new Map();
categories.forEach(category => category.elements.forEach(number => categoryByNumber.set(number, category)));

const table = document.querySelector("#periodic-table");
const search = document.querySelector("#search");
const categoryFilter = document.querySelector("#category");
const details = document.querySelector("#details");
const detailsBackdrop = document.querySelector("#details-backdrop");
const detailsTitle = document.querySelector("#details-title");
const detailsSubtitle = document.querySelector("#details-subtitle");
const detailsCopy = document.querySelector("#details-copy");
const detailsProperties = document.querySelector("#details-properties");
const elementButtons = [];

categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    categoryFilter.append(option);

    const legendItem = document.createElement("span");
    legendItem.className = "legend-item";
    legendItem.innerHTML = `<span class="swatch" style="--element-color:${category.color}"></span>${category.name}`;
    document.querySelector("#legend").append(legendItem);
});

table.insertAdjacentHTML("beforeend", `
    <span class="series-label" style="grid-row:9">Lanthanides</span>
    <span class="series-label" style="grid-row:10">Actinides</span>
`);

rawElements.forEach(element => {
    const category = categoryByNumber.get(element.number);
    const properties = window.elementDetails[element.number - 1];
    const period = element.number <= 2 ? 1
        : element.number <= 10 ? 2
            : element.number <= 18 ? 3
                : element.number <= 36 ? 4
                    : element.number <= 54 ? 5
                        : element.number <= 86 ? 6 : 7;
    const isFBlock = (element.number >= 57 && element.number <= 71) || (element.number >= 89 && element.number <= 103);
    const row = isFBlock ? (element.number <= 71 ? 9 : 10) : period;
    let group;
    if (period === 1) group = element.number === 1 ? 1 : 18;
    else if (period === 2 || period === 3) group = element.number <= (period === 2 ? 4 : 12) ? element.number - (period === 2 ? 2 : 10) : element.number + 8;
    else if (period === 4) group = element.number - 18;
    else if (period === 5) group = element.number - 36;
    else if (period === 6) group = element.number >= 72 ? element.number - 68 : element.number - 54;
    else group = element.number >= 104 ? element.number - 100 : element.number - 86;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "element";
    button.style.setProperty("--element-color", category.color);
    button.style.gridRow = String(row);
    button.style.gridColumn = String(isFBlock ? element.number - (element.number <= 71 ? 53 : 85) : group);
    button.dataset.number = String(element.number);
    button.dataset.category = category.id;
    button.dataset.search = `${element.name} ${element.symbol} ${element.number}`.toLocaleLowerCase("en");
    button.setAttribute("aria-label", `${element.name}, ${element.symbol}, atomic number ${element.number}`);
    button.innerHTML = `<span class="number">${element.number}</span><span class="symbol">${element.symbol}</span><span class="name">${element.name}</span><span class="mass">${element.mass}</span>`;
    button.addEventListener("click", () => {
        document.querySelector(".element.selected")?.classList.remove("selected");
        button.classList.add("selected");
        showElementDetails(element, category, properties, button);
    });
    table.append(button);
    elementButtons.push(button);
});

function addDetail(label, value, className = "") {
    const item = document.createElement("div");
    item.className = `detail-item ${className}`.trim();

    const name = document.createElement("span");
    name.className = "detail-label";
    name.textContent = label;
    const content = document.createElement("span");
    content.className = "detail-value";
    content.textContent = value;

    item.append(name, content);
    detailsProperties.append(item);
}

function formatTemperature(kelvin) {
    const celsius = (kelvin - 273.15).toFixed(2);
    return `${celsius} °C (${kelvin} K)`;
}

function showElementDetails(element, category, properties, button) {
    const isFBlock = (element.number >= 57 && element.number <= 71)
        || (element.number >= 89 && element.number <= 103);
    const isEstimated = element.number >= 104;

    detailsTitle.textContent = element.name;
    detailsTitle.style.color = category.color;
    detailsSubtitle.textContent = `${element.symbol} · ${category.name}`;
    detailsCopy.textContent = `Atomic number: ${element.number} · Atomic mass: ${element.mass}`;
    detailsProperties.replaceChildren();
    detailsProperties.hidden = false;

    addDetail("Group", isFBlock ? "f-block" : String(getGroup(element.number)));
    addDetail("Period", String(getPeriod(element.number)));
    addDetail("Phase at room temperature", `${properties.phase}${isEstimated ? " (predicted)" : ""}`);
    addDetail("Electrons per shell", properties.shells.join(", "));
    addDetail("Electron configuration", properties.electronConfiguration);
    addDetail("Melting point", properties.meltingPointK === null
        ? "Not available"
        : `${formatTemperature(properties.meltingPointK)}${isEstimated ? " (estimated)" : ""}`);
    addDetail("Boiling point", properties.boilingPointK === null
        ? "Not available"
        : `${formatTemperature(properties.boilingPointK)}${isEstimated ? " (estimated)" : ""}`);

    if (properties.density !== null) {
        const density = Number(properties.density).toLocaleString("en", { maximumSignificantDigits: 4 });
        const unit = properties.densityUnit === "g/cm3" ? "g/cm³" : properties.densityUnit;
        addDetail("Density", `${density} ${unit}`);
    }
    if (properties.electronegativity !== null) {
        addDetail("Electronegativity (Pauling)", String(properties.electronegativity));
    }
    if (properties.discoveredBy) {
        addDetail("Discovered by", properties.discoveredBy);
    }

    const note = document.createElement("p");
    note.className = "details-copy details-note";
    note.textContent = isEstimated || properties.electronConfiguration.includes("*")
        ? "Properties of superheavy elements are theoretical estimates; * marks an unconfirmed electron configuration."
        : "Melting and boiling points are shown in °C and K.";
    detailsProperties.append(note);

    if (properties.source && properties.source.startsWith("https://")) {
        const sourceItem = document.createElement("div");
        sourceItem.className = "detail-item detail-source";
        const link = document.createElement("a");
        link.className = "detail-value";
        link.href = properties.source;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View element source";
        sourceItem.append(link);
        detailsProperties.append(sourceItem);
    }

    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    details.classList.toggle("open", isMobile);
    detailsBackdrop.classList.toggle("open", isMobile);
    details.setAttribute("aria-modal", String(isMobile));
    if (isMobile) {
        document.querySelector("#details-close").focus({ preventScroll: true });
    }
}

function getPeriod(number) {
    if (number <= 2) return 1;
    if (number <= 10) return 2;
    if (number <= 18) return 3;
    if (number <= 36) return 4;
    if (number <= 54) return 5;
    if (number <= 86) return 6;
    return 7;
}

function getGroup(number) {
    const period = getPeriod(number);
    if (period === 1) return number === 1 ? 1 : 18;
    if (period === 2 || period === 3) {
        return number <= (period === 2 ? 4 : 12)
            ? number - (period === 2 ? 2 : 10)
            : number + 8;
    }
    if (period === 4) return number - 18;
    if (period === 5) return number - 36;
    if (period === 6) return number >= 72 ? number - 68 : number - 54;
    return number >= 104 ? number - 100 : number - 86;
}

function closeElementDetails() {
    details.classList.remove("open");
    detailsBackdrop.classList.remove("open");
    details.setAttribute("aria-modal", "false");
    document.querySelector(".element.selected")?.focus({ preventScroll: true });
}

document.querySelector("#details-close").addEventListener("click", closeElementDetails);
detailsBackdrop.addEventListener("click", closeElementDetails);
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && details.classList.contains("open")) {
        closeElementDetails();
    }
});

function filterElements() {
    const query = search.value.trim().toLocaleLowerCase("en");
    const selectedCategory = categoryFilter.value;
    elementButtons.forEach(button => {
        const matches = button.dataset.search.includes(query)
            && (selectedCategory === "all" || button.dataset.category === selectedCategory);
        button.classList.toggle("dimmed", !matches);
    });
}

search.addEventListener("input", filterElements);
categoryFilter.addEventListener("change", filterElements);
