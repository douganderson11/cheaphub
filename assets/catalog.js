(function () {
  const CATEGORY_LABELS = {
    home: "Home Savings",
    everyday: "Everyday Shopping",
    travel: "Travel"
  };

  const MODULES = {
    "home-tools-under-25": {
      ids: [
        "craftsman-25ft-tape-amazon",
        "klein-16ft-compact-tape-amazon",
        "craftsman-26pc-ratcheting-screwdriver-amazon",
        "klein-11in1-screwdriver-nut-driver-amazon",
        "dewalt-40pc-flextorq-impact-bit-set-amazon",
        "craftsman-20oz-fiberglass-hammer-amazon",
        "estwing-16oz-rip-hammer-amazon",
        "klein-flickblade-utility-knife-amazon",
        "irwin-vise-grip-11in-locking-c-clamp-amazon",
        "amazon-basics-15ft-extension-cord-2pk-amazon",
        "black-decker-slip-joint-pliers-2pk-amazon"
      ]
    },
    "kitchen-under-50": {
      category: "home",
      ceiling: ["under_25", "under_50"],
      subcategory: ["kitchen-tools", "cookware", "food-storage"]
    },
    "travel-under-50": {
      category: "travel",
      ceiling: ["under_25", "under_50"]
    },
    "travel-accessories-under-50": {
      ids: [
        "travelon-self-laminating-luggage-tags-3pk-amazon",
        "european-type-c-plug-adapter-2pk-amazon",
        "epicka-universal-travel-adapter-6port-amazon",
        "cabeau-evolution-classic-travel-pillow-target",
        "zeoprix-memory-foam-travel-neck-pillow-black-amazon",
        "nalgene-32oz-wide-mouth-amazon",
        "powcan-26oz-bottle-cotton-candy-amazon",
        "zojirushi-stainless-mug-16oz-smoky-blue-amazon",
        "packit-freezable-lunch-bag-travel-note",
        "jansport-superbreak-one-backpack-black-amazon",
        "under-armour-hustle-6-backpack-black-amazon"
      ]
    },
    "everyday-staples": {
      category: "everyday"
    },
    "practical-gifts-under-25": {
      ceiling: ["under_25"],
      subcategory: [
        "cleaning",
        "cables-chargers",
        "organization",
        "batteries",
        "food-storage",
        "kitchen-tools",
        "drinkware"
      ]
    },
    "desk-under-100": {
      ceiling: ["under_25", "under_50", "under_100"],
      subcategory: ["cables-chargers", "organization", "office-home"]
    },
    "home-comfort-under-100": {
      ceiling: ["under_25", "under_50", "under_100"],
      subcategory: ["lighting", "bath", "cleaning-tools", "cleaning", "home-decor", "furniture"]
    },
    "carry-on-luggage-under-150": {
      ids: [
        "samsonite-solyte-dlx-20in-midnight-black-amazon",
        "trips-axis-20in-carry-on-amazon",
        "jessica-simpson-aris-20in-carry-on-niagara-amazon",
        "wrangler-22in-hardside-spinner-lilac-amazon",
        "kenneth-cole-chelsea-20in-backpack-bundle-amazon",
        "kenneth-cole-chelsea-underseat-laptop-amazon",
        "kenneth-cole-diamond-tower-2pc-luggage-amazon",
        "kenneth-cole-madison-square-2pc-luggage-amazon",
        "jessica-simpson-countryside-3pc-set-amazon"
      ]
    },
    "everyday-restock-under-25": {
      ids: [
        "chex-corn-cereal-18oz-amazon",
        "hellmanns-real-mayo-20oz-3pk-amazon",
        "starbucks-french-roast-ground-18oz-amazon",
        "starbucks-medium-roast-variety-3pk-amazon",
        "goldfish-cheddar-30ct-amazon",
        "general-mills-classic-mix-20ct-amazon",
        "welchs-fruit-snacks-mixed-summer-60ct-amazon",
        "frito-lay-fun-times-mix-40ct-amazon",
        "black-forest-stretch-island-fruit-strips-48ct-amazon",
        "energizer-alkaline-power-aaa-32-amazon",
        "tide-pods-42ct-amazon",
        "seventh-generation-paper-towels-140ct-amazon"
      ]
    },
    "holiday-gifts-under-50": {
      ids: [
        "national-tree-24in-crestwood-spruce-wreath-amazon",
        "yankee-candle-balsam-cedar-3wick-14-5oz-amazon",
        "yankee-candle-sugared-cinnamon-apple-22oz-amazon",
        "swiss-miss-milk-chocolate-cocoa-50ct-amazon",
        "chike-white-chocolate-peppermint-protein-coffee-amazon",
        "annas-thins-caramel-pepparkakor-12pk-amazon",
        "nostalgia-theater-popcorn-24pk-amazon",
        "crest-3d-whitestrips-professional-effects-amazon",
        "ring-indoor-cam-2k-plug-in-white-amazon",
        "ring-battery-doorbell-2k-speckled-gray-amazon",
        "ring-outdoor-cam-2k-battery-white-amazon"
      ]
    },
    "stocking-stuffers-under-25": {
      ids: [
        "travelon-self-laminating-luggage-tags-3pk-amazon",
        "samsonite-manual-luggage-scale-amazon",
        "epicka-universal-travel-adapter-6port-amazon",
        "klein-16ft-compact-tape-amazon",
        "klein-11in1-screwdriver-nut-driver-amazon",
        "kitchenaid-albany-mini-oven-mitt-2pk-honey-amazon",
        "oxo-kitchen-herb-scissors-oxo-com",
        "powcan-26oz-bottle-cotton-candy-amazon",
        "zojirushi-stainless-mug-16oz-smoky-blue-amazon",
        "rip-van-dark-chocolate-peanut-butter-wafers-16ct-amazon",
        "two-rivers-hot-chocolate-pods-40ct-amazon",
        "yankee-candle-kitchen-spice-22oz-amazon",
        "blink-mini-2k-plus-camera-amazon"
      ]
    },
    "thanksgiving-hosting": {
      ids: [
        "crockpot-2-5qt-casserole-slow-cooker-amazon",
        "gourmia-6qt-window-air-fryer-target",
        "ninja-blender-pro-plus-bl660-amazon",
        "keurig-k-express-island-berry-amazon",
        "happy-belly-french-roast-kcups-100-amazon",
        "poppi-prebiotic-soda-major-mix-12pk-amazon",
        "oxo-good-grips-salad-spinner-amazon",
        "rubbermaid-brilliance-9-6cup-2pk-amazon",
        "bedsure-queen-sheet-set-amazon",
        "room-essentials-6pc-dorm-towel-set-target"
      ]
    },
    "january-kitchen-home-reset": {
      ids: [
        "amazon-basics-vacuum-storage-bags-12pk-amazon",
        "finish-quantum-dishwasher-pods-100ct-amazon",
        "brita-elite-replacement-filter-2pk-amazon",
        "rubbermaid-brilliance-plastic-16cup-3pk-amazon",
        "cosori-electric-kettle-1-7l-black-amazon",
        "crock-pot-7qt-manual-slow-cooker-stainless-amazon",
        "lodge-essential-enamel-dutch-oven-6qt-caribbean-blue-amazon",
        "lasko-755320-digital-ceramic-tower-heater-amazon",
        "utopia-bedding-fleece-blanket-queen-grey-amazon",
        "dreo-air-purifier-dr-hap008-amazon",
        "glamburg-8pc-towel-set-pink-amazon",
        "bissell-little-green-1400b-amazon"
      ]
    },
    priority: {
      priorityOnly: true
    },
    all: {}
  };

  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  });

  function text(el, value) {
    el.textContent = value;
    return el;
  }

  function el(name, className) {
    const node = document.createElement(name);
    if (className) node.className = className;
    return node;
  }

  function formatDate(iso) {
    if (!iso) return "Date pending";
    const parts = iso.split("-").map(Number);
    if (parts.length !== 3 || parts.some((n) => !n && n !== 0)) return iso;
    const [year, month, day] = parts;
    return `${MONTHS[month - 1]} ${day}, ${year}`;
  }


  function comparePriceLabel(product) {
    const basis = (product.discount_basis || "").toLowerCase();
    if (basis.includes("typical price")) return "Typical";
    if (basis.includes("regular price") || /\sreg\s/.test(` ${basis} `)) return "Regular";
    return "List";
  }

  function formatPrice(product) {
    if (product.current_price == null) return "Check current price";
    return money.format(product.current_price);
  }

  function csv(value) {
    return (value || "")
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
  }

  function matchesMount(product, rules) {
    if (rules.priorityOnly && !product.priority_rank) return false;
    if (rules.category && product.category !== rules.category) return false;
    if (rules.ceiling && !rules.ceiling.includes(product.ceiling_bucket)) return false;
    if (rules.subcategory && !rules.subcategory.includes(product.subcategory)) return false;
    if (rules.merchant && product.merchant !== rules.merchant) return false;
    if (Array.isArray(rules.ids) && rules.ids.length && !rules.ids.includes(product.id)) return false;
    return true;
  }

  function rulesFromMount(mount) {
    const moduleName = mount.getAttribute("data-module");
    const base = moduleName && MODULES[moduleName] ? { ...MODULES[moduleName] } : {};
    const category = mount.getAttribute("data-category");
    const ceiling = csv(mount.getAttribute("data-ceiling"));
    const subcategory = csv(mount.getAttribute("data-subcategory"));
    const merchant = mount.getAttribute("data-merchant");
    if (category) base.category = category;
    if (ceiling.length) base.ceiling = ceiling;
    if (subcategory.length) base.subcategory = subcategory;
    if (merchant) base.merchant = merchant;
    if (mount.getAttribute("data-priority") === "true") base.priorityOnly = true;
    return base;
  }

  function sortProducts(products) {
    return products.slice().sort((a, b) => {
      if (a.is_verified_discount !== b.is_verified_discount) {
        return a.is_verified_discount ? -1 : 1;
      }
      const aPriority = a.priority_rank || 999;
      const bPriority = b.priority_rank || 999;
      if (aPriority !== bPriority) return aPriority - bPriority;
      return a.sort_index - b.sort_index;
    });
  }

  function outboundHref(product) {
    return `/go/${product.id}/`;
  }

  function hasPhoto(product) {
    return Boolean(product && product.image_url);
  }

  function renderMedia(product) {
    const link = el("a", "offer-media-link");
    link.href = outboundHref(product);
    link.rel = "sponsored noopener noreferrer";

    const media = el("div", "offer-media");
    const img = document.createElement("img");
    img.src = product.image_url;
    img.alt = product.image_alt || product.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 400;
    img.height = 400;
    img.addEventListener("error", () => {
      const card = link.closest(".offer-card");
      if (card) card.remove();
    });
    media.append(img);
    link.append(media);
    return link;
  }

  function renderCard(product) {
    if (!hasPhoto(product)) return null;
    const card = el("article", "offer-card");
    card.id = product.id;
    card.append(renderMedia(product));

    if (Number.isInteger(product.deal_number) && product.deal_number > 0) {
      card.append(text(el("p", "deal-number"), `Deal #${product.deal_number}`));
    }

    const kicker = el("span", "kicker");
    text(kicker, `${product.topic} · ${product.merchant}`);
    card.append(kicker);

    if (product.is_verified_discount) {
      card.append(text(el("span", "verified-badge"), "Verified discount"));
    } else {
      card.append(text(el("span", "price-check-badge"), "Price check"));
    }

    const heading = el("h3");
    const titleLink = el("a");
    titleLink.href = outboundHref(product);
    titleLink.rel = "sponsored noopener noreferrer";
    text(titleLink, product.title);
    heading.append(titleLink);
    card.append(heading);

    const price = el("p", "offer-price");
    text(price, formatPrice(product));
    card.append(price);

    if (product.is_verified_discount && product.list_or_typical_price != null) {
      card.append(text(el("p", "offer-list"), `${comparePriceLabel(product)} ${money.format(product.list_or_typical_price)}`));
    }

    const button = el("a", "button");
    button.href = outboundHref(product);
    button.rel = "sponsored noopener noreferrer";
    text(button, product.current_price == null ? `Check current price at ${product.merchant}` : `View deal at ${product.merchant}`);
    card.append(button);

    const details = el("details", "offer-details");
    details.append(text(el("summary"), "Details"));
    if (product.discount_basis) {
      details.append(text(el("p", "offer-basis"), product.discount_basis));
    }
    if (product.short_pitch) {
      details.append(text(el("p"), product.short_pitch));
    }
    if (product.restrictions_notes) {
      details.append(text(el("p", "offer-restrictions"), `Restrictions: ${product.restrictions_notes}`));
    }
    details.append(text(el("p", "checked"), `Last checked: ${formatDate(product.last_checked_date)}`));
    card.append(details);
    return card;
  }

  function emptyState(mount) {
    const note = el("div", "status-panel catalog-empty");
    note.append(text(el("p"), "No catalog items match this view yet."));
    mount.replaceChildren(note);
  }

  function renderGrid(mount, products) {
    if (!products.length) {
      emptyState(mount);
      return;
    }
    const limit = Number(mount.getAttribute("data-limit") || 0);
    const shown = limit > 0 ? products.slice(0, limit) : products;
    const grid = el("div", "offer-grid");
    shown.forEach((product) => {
      const card = renderCard(product);
      if (card) grid.append(card);
    });
    const nodes = [grid];
    if (limit > 0 && products.length > shown.length) {
      const more = el("p", "catalog-more");
      const link = el("a", "text-link");
      link.href = mount.getAttribute("data-more-href") || "/deals/";
      text(link, `See all ${products.length} matching products`);
      more.append(link);
      nodes.push(more);
    }
    mount.replaceChildren(...nodes);
  }

  function uniqueValues(products, key) {
    return [...new Set(products.map((product) => product[key]))].sort();
  }

  function applyInteractiveFilter(mount, products) {
    const kind = mount.getAttribute("data-filter");
    if (!kind) {
      renderGrid(mount, products);
      return;
    }

    const params = new URLSearchParams(location.search);
    const startValue = params.get(kind) || "all";
    const wrap = el("div", "catalog-filter-wrap");
    const controls = el("div", "filter-controls");
    const id = `catalog-filter-${kind}`;
    const label = el("label");
    label.setAttribute("for", id);
    text(label, kind === "merchant" ? "Merchant" : "Category");
    const select = el("select");
    select.id = id;

    const options = [["all", kind === "merchant" ? "All merchants" : "All categories"]];
    if (kind === "category") {
      uniqueValues(products, "category").forEach((value) => {
        options.push([value, CATEGORY_LABELS[value] || value]);
      });
    } else if (kind === "merchant") {
      uniqueValues(products, "merchant").forEach((value) => options.push([value, value]));
    }
    options.forEach(([value, labelText]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = labelText;
      select.append(option);
    });
    if (options.some(([value]) => value === startValue)) select.value = startValue;

    const gridHost = el("div");
    const apply = () => {
      const value = select.value;
      const filtered = products.filter((product) => value === "all" || product[kind] === value);
      renderGrid(gridHost, filtered);
    };
    select.addEventListener("change", apply);
    controls.append(label, select);
    wrap.append(controls, gridHost);
    mount.replaceChildren(wrap);
    apply();
  }

  function hashScroll() {
    const id = location.hash.replace("#", "");
    if (!id) return;
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ block: "start" });
  }

  function init(data) {
    const products = (data.products || []).filter(
      (product) => hasPhoto(product) && product.status !== "expired"
    );
    document.querySelectorAll("[data-catalog]").forEach((mount) => {
      const matched = sortProducts(products.filter((product) => matchesMount(product, rulesFromMount(mount))));
      applyInteractiveFilter(mount, matched);
    });
    if (location.hash) hashScroll();
  }

  if (!document.querySelector("[data-catalog]")) return;

  fetch("/assets/catalog.json")
    .then((response) => {
      if (!response.ok) throw new Error("catalog unavailable");
      return response.json();
    })
    .then(init)
    .catch(() => {
      document.querySelectorAll("[data-catalog]").forEach((mount) => {
        const note = el("div", "status-panel catalog-empty");
        note.append(text(el("p"), "The product catalog could not be loaded. Refresh, or browse the buying guides."));
        mount.replaceChildren(note);
      });
    });
})();
