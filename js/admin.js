/* CodeLingo yönetim paneli: terim sözlüğü için ekleme, listeleme,
   güncelleme ve silme işlemleri. Veri yapısı ve kayıt fonksiyonları
   data.js dosyasındadır. */

const $ = (id) => document.getElementById(id);

const termForm = $("term-form");
const deleteDialog = $("delete-dialog");

let editingId = null;      // Düzenlenen kaydın ID'si, yeni kayıtta null
let pendingDeleteId = null;
let highlightId = null;    // Kaydettikten sonra tabloda vurgulanacak satır
let toastTimer = null;

// Metni textContent ile yazar; girilen veri HTML olarak çalışmaz.
function createEl(tag, { text, className } = {}, children = []) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  el.append(...children);
  return el;
}

function showToast(message, isError = false) {
  const toast = $("toast");
  toast.textContent = message;
  toast.className = isError ? "show error-toast" : "show";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.className = ""; }, 4000);
}

const SAVE_ERROR = "Kaydedilemedi. Tarayıcının site verilerini saklamasına izin verip tekrar dene.";

/* --- GENEL BAKIŞ --- */
function renderDashboard() {
  const { terms } = loadTermStore();

  $("stat-total").textContent = terms.length;
  $("stat-categories").textContent = new Set(terms.map((t) => t.category)).size;
  $("stat-units").textContent = units.length;
  $("stat-questions").textContent = units.reduce((sum, u) => sum + u.questions.length, 0);

  // ID'ler sırayla arttığı için en büyük ID en son eklenen kayıttır.
  const recent = [...terms].sort((a, b) => b.id - a.id).slice(0, 5);
  $("recent-list").replaceChildren(...(recent.length
    ? recent.map((t) => createEl("li", {}, [
        createEl("div", {}, [
          createEl("strong", { text: t.term }),
          createEl("span", { text: t.meaning })
        ]),
        createEl("span", { text: t.category, className: "muted" })
      ]))
    : [createEl("li", { text: "Henüz terim yok. İlk terimi ekleyerek başla." })]));

  $("category-list").replaceChildren(...TERM_CATEGORIES.map((category) => {
    const count = terms.filter((t) => t.category === category).length;
    const bar = createEl("span", { className: "bar" });
    bar.style.setProperty("--ratio", terms.length ? count / terms.length : 0);
    return createEl("li", {}, [
      createEl("span", { text: category }),
      createEl("span", { text: count, className: "num" }),
      bar
    ]);
  }));
}

/* --- TABLO (READ) --- */
function renderTable() {
  const { terms } = loadTermStore();
  const query = $("table-search").value;
  const idQuery = query.trim().replace(/^#/, "");
  const matches = searchTerms(terms, query);
  const visible = terms.filter((t) => matches.includes(t) || String(t.id) === idQuery);

  $("table-count").textContent = visible.length === terms.length
    ? `${terms.length} terim`
    : `${terms.length} terimden ${visible.length} tanesi`;

  $("terms-body").replaceChildren(...visible.map((t) => {
    const cell = (label, content, className) => {
      const td = createEl("td", { className }, [content]);
      td.dataset.label = label;
      return td;
    };
    const action = (text, name, className) => {
      const btn = createEl("button", { text, className });
      btn.type = "button";
      btn.dataset.action = name;
      btn.dataset.id = t.id;
      btn.setAttribute("aria-label", `${t.term}: ${text}`);
      return btn;
    };

    const row = createEl("tr", { className: t.id === highlightId ? "highlight" : "" }, [
      cell("ID", String(t.id), "num"),
      cell("Terim", createEl("div", {}, [
        createEl("strong", { text: t.term }),
        createEl("span", { text: t.meaning, className: "muted" })
      ])),
      cell("Açıklama", t.description),
      cell("Kategori", t.category),
      cell("Seviye", t.level),
      cell("İşlemler", createEl("div", { className: "row-actions" }, [
        action("Düzenle", "edit", "btn btn-small"),
        action("Sil", "delete", "btn btn-small btn-delete")
      ]))
    ]);
    return row;
  }));

  $("terms-table").hidden = visible.length === 0;
  $("table-empty").hidden = visible.length > 0;
  $("table-empty").textContent = terms.length
    ? "Aramana uyan terim yok. Başka bir kelime dene."
    : "Sözlük boş. \"Yeni terim ekle\" ile ilk kaydı oluştur.";
}

$("table-search").addEventListener("input", renderTable);

$("terms-body").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.dataset.action === "edit") location.hash = `edit-${id}`;
  else askDelete(id);
});

/* --- FORM (CREATE / UPDATE) --- */
function fillSelect(select, options) {
  const placeholder = new Option("Seç", "");
  select.replaceChildren(placeholder, ...options.map((o) => new Option(o, o)));
}

function setFieldError(field, message) {
  $(`e-${field.name}`).textContent = message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
}

function openForm(id) {
  const record = id === null ? null : loadTermStore().terms.find((t) => t.id === id);
  if (id !== null && !record) {
    showToast("Bu terim artık yok.", true);
    location.replace("#terms");
    return;
  }

  editingId = id;
  termForm.reset();
  termForm.querySelectorAll("[required]").forEach((f) => setFieldError(f, ""));

  if (record) {
    ["term", "meaning", "description", "category", "level", "example"].forEach((name) => {
      termForm.elements[name].value = record[name] || "";
    });
  }

  $("form-title").textContent = record ? `Terimi düzenle (ID ${record.id})` : "Yeni terim";
  $("form-submit").textContent = record ? "Değişiklikleri kaydet" : "Terimi ekle";
}

function validateForm(data, terms) {
  const messages = {
    term: "İngilizce terimi yaz.",
    meaning: "Türkçe karşılığını yaz.",
    description: "Kısa bir açıklama yaz.",
    category: "Bir kategori seç.",
    level: "Bir seviye seç."
  };
  const errors = {};
  Object.keys(messages).forEach((name) => {
    if (!data[name]) errors[name] = messages[name];
  });

  const duplicate = terms.find((t) =>
    t.id !== editingId && t.term.toLowerCase() === data.term.toLowerCase()
  );
  if (data.term && duplicate) {
    errors.term = `Bu terim zaten kayıtlı (ID ${duplicate.id}).`;
  }
  return errors;
}

termForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const store = loadTermStore();
  const data = {};
  new FormData(termForm).forEach((value, name) => { data[name] = value.trim(); });

  const errors = validateForm(data, store.terms);
  const required = [...termForm.querySelectorAll("[required]")];
  required.forEach((f) => setFieldError(f, errors[f.name] || ""));
  const firstInvalid = required.find((f) => errors[f.name]);
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const isNew = editingId === null;
  let id = editingId;
  if (isNew) {
    id = store.nextId;
    store.nextId += 1;
    store.terms.push({ id, ...data });
  } else {
    const index = store.terms.findIndex((t) => t.id === id);
    if (index === -1) {
      showToast("Bu terim başka bir sekmede silinmiş.", true);
      return;
    }
    store.terms[index] = { ...store.terms[index], ...data };
  }

  if (!saveTermStore(store)) {
    showToast(SAVE_ERROR, true);
    return;
  }

  highlightId = id;
  $("table-search").value = "";
  location.hash = "terms";
  showToast(isNew ? `"${data.term}" eklendi.` : `"${data.term}" güncellendi.`);
});

/* --- SİLME (DELETE) --- */
function askDelete(id) {
  const record = loadTermStore().terms.find((t) => t.id === id);
  if (!record) return renderTable();
  pendingDeleteId = id;
  $("delete-text").textContent =
    `"${record.term}" (ID ${id}) hem panelden hem ana sitedeki sözlükten kaldırılacak. Bu işlem geri alınamaz.`;
  deleteDialog.returnValue = "cancel";
  deleteDialog.showModal();
}

deleteDialog.addEventListener("close", () => {
  const id = pendingDeleteId;
  pendingDeleteId = null;
  if (deleteDialog.returnValue !== "delete") return;

  const store = loadTermStore();
  const record = store.terms.find((t) => t.id === id);
  if (!record) return renderTable();
  store.terms = store.terms.filter((t) => t.id !== id);

  if (!saveTermStore(store)) {
    showToast(SAVE_ERROR, true);
    return;
  }
  renderTable();
  $("table-search").focus();
  showToast(`"${record.term}" silindi.`);
});

/* --- SAYFA GEÇİŞLERİ --- */
function showView() {
  const hash = location.hash.slice(1);
  const editMatch = hash.match(/^edit-(\d+)$/);
  const view = editMatch || hash === "new" ? "form" : hash === "terms" ? "terms" : "dashboard";

  ["dashboard", "terms", "form"].forEach((name) => { $(`view-${name}`).hidden = name !== view; });

  // Düzenleme, "Yeni terim" değil "Terimler" bölümüne aittir.
  const activeMenu = editMatch ? "terms" : view;
  document.querySelectorAll(".menu a").forEach((a) => {
    if (a.dataset.view === activeMenu) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  if (view === "dashboard") renderDashboard();
  if (view === "terms") {
    renderTable();
    document.querySelector("tr.highlight")?.scrollIntoView({ block: "center" });
    highlightId = null;
  } else {
    window.scrollTo(0, 0);
  }
  if (view === "form") openForm(editMatch ? Number(editMatch[1]) : null);
}

window.addEventListener("hashchange", showView);

// Başka bir sekmede yapılan değişiklikleri göster (açık formdaki girişlere dokunma).
window.addEventListener("storage", (e) => {
  if (e.key !== TERMS_STORAGE_KEY && e.key !== null) return;
  renderDashboard();
  renderTable();
});

fillSelect($("f-category"), TERM_CATEGORIES);
fillSelect($("f-level"), TERM_LEVELS);
showView();
