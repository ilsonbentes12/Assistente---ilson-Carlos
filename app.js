"use strict";

const demoRecords = {
  "TESTE-0001": Object.freeze({
    status: "localizado",
    paciente: Object.freeze({
      cpf: "000.000.000-00",
      cartaoSus: "000 0000 0000 0000",
      nomeMae: "Mãe fictícia 001"
    }),
    documents: Object.freeze({
      prontuario: { available: true, location: "Arquivo físico · Estante A-02 · Caixa 014" },
      exames: { available: true, location: "Arquivo digital simulado · Pasta de exames" },
      alta: { available: false, location: "" }
    })
  }),
  "TESTE-0002": Object.freeze({
    status: "localizado",
    paciente: Object.freeze({
      cpf: "111.111.111-11",
      cartaoSus: "111 1111 1111 1111",
      nomeMae: "Mãe fictícia 002"
    }),
    documents: Object.freeze({
      prontuario: { available: true, location: "Arquivo físico · Estante B-01 · Caixa 008" },
      exames: { available: false, location: "" },
      alta: { available: true, location: "Arquivo digital simulado · Resumos de alta" }
    })
  }),
  "TESTE-0003": Object.freeze({
    status: "localizado",
    paciente: Object.freeze({
      cpf: "222.222.222-22",
      cartaoSus: "222 2222 2222 2222",
      nomeMae: "Mãe fictícia 003"
    }),
    documents: Object.freeze({
      prontuario: { available: true, location: "Arquivo físico · Estante C-03 · Caixa 021" },
      exames: { available: true, location: "Arquivo digital simulado · Pasta de exames" },
      alta: { available: true, location: "Arquivo digital simulado · Resumos de alta" }
    })
  })
};

const documentNames = Object.freeze({
  prontuario: "Prontuário",
  exames: "Exames",
  alta: "Resumo de alta"
});

const form = document.querySelector("#search-form");
const recordInput = document.querySelector("#record-number");
const documentSelect = document.querySelector("#document-type");
const authorizedToggle = document.querySelector("#authorized-demo");
const conversation = document.querySelector("#conversation");
const historyList = document.querySelector("#history-list");
const searchCount = document.querySelector("#search-count");
const historyCount = document.querySelector("#history-count");
const toast = document.querySelector("#toast");
const submitButton = form.querySelector("button[type='submit']");
const clearHistoryButton = document.querySelector("#clear-history");
const newConversationButton = document.querySelector("#new-conversation");
const exportReportButton = document.querySelector("#export-report");
const overviewView = document.querySelector("#overview-view");
const recordsView = document.querySelector("#prontuarios-view");
const documentsView = document.querySelector("#documentos-view");
const adminView = document.querySelector("#admin-view");
const recordsFilter = document.querySelector("#records-filter");
const recordsList = document.querySelector("#records-list");
const recordsEmpty = document.querySelector("#records-empty");
const documentsFilter = document.querySelector("#documents-filter");
const documentsList = document.querySelector("#documents-list");
const documentsEmpty = document.querySelector("#documents-empty");
const adminRecordList = document.querySelector("#admin-record-list");
const registerForm = document.querySelector("#register-form");
const openRegisterFormButton = document.querySelector("#open-register-form");
const cancelRegisterButton = document.querySelector("#cancel-register");
const closeRegisterFormButton = document.querySelector("#close-register-form");
const openAttachmentsButton = document.querySelector("#open-attachments");
const attachmentForm = document.querySelector("#attachment-form");
const cancelAttachmentsButton = document.querySelector("#cancel-attachments");
const attachmentRecordSelect = document.querySelector("#attachment-record");
const attachmentListRecordSelect = document.querySelector("#attachment-list-record");
const attachmentCategorySelect = document.querySelector("#attachment-category");
const attachmentFilesInput = document.querySelector("#attachment-files");
const attachmentList = document.querySelector("#attachment-list");
const attachmentEmpty = document.querySelector("#attachment-empty");
const attachmentCount = document.querySelector("#attachment-count");

let consultationCount = 0;
let toastTimer;
let sessionHistory = [];
const sessionAttachments = new Map();
let attachmentSequence = 0;

function renderRecordRows(filter = "") {
  const normalizedFilter = filter.trim().toUpperCase();
  const records = Object.entries(demoRecords).filter(([recordNumber]) =>
    recordNumber.includes(normalizedFilter)
  );
  recordsList.replaceChildren();

  for (const [recordNumber, record] of records) {
    const row = document.createElement("tr");
    const numberCell = document.createElement("td");
    const recordNumberElement = document.createElement("strong");
    recordNumberElement.className = "record-number";
    recordNumberElement.textContent = recordNumber;
    numberCell.append(recordNumberElement);

    const documentsCell = document.createElement("td");
    documentsCell.textContent = Object.entries(record.documents)
      .filter(([, document]) => document.available)
      .map(([type]) => documentNames[type])
      .join(", ");

    const locationCell = document.createElement("td");
    locationCell.textContent = record.documents.prontuario.location || "Localização não cadastrada";

    const actionCell = document.createElement("td");
    const searchButton = document.createElement("button");
    searchButton.className = "record-open-button";
    searchButton.type = "button";
    searchButton.dataset.recordSearch = recordNumber;
    searchButton.textContent = "Buscar prontuário";
    actionCell.append(searchButton);

    row.append(numberCell, documentsCell, locationCell, actionCell);
    recordsList.append(row);
  }

  recordsEmpty.hidden = records.length > 0;
}

function normalizeIdentifier(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase();
}

function findDemoRecord(identifier) {
  const normalizedIdentifier = normalizeIdentifier(identifier);
  if (!normalizedIdentifier) return null;

  return Object.entries(demoRecords).find(([recordNumber, record]) => {
    const searchableValues = [
      recordNumber,
      record.paciente.cpf,
      record.paciente.cartaoSus,
      record.paciente.nomeMae
    ];
    return searchableValues.some((value) => normalizeIdentifier(value) === normalizedIdentifier);
  }) || null;
}

function renderDocumentRows(filter = "") {
  const normalizedFilter = normalizeIdentifier(filter);
  const records = Object.entries(demoRecords).filter(([recordNumber, record]) => {
    const searchableValues = [
      recordNumber,
      record.paciente.cpf,
      record.paciente.cartaoSus,
      record.paciente.nomeMae
    ];
    return searchableValues.some((value) => normalizeIdentifier(value).includes(normalizedFilter));
  });
  documentsList.replaceChildren();

  for (const [recordNumber, record] of records) {
    const row = document.createElement("tr");
    const values = [
      recordNumber,
      record.paciente.cpf,
      record.paciente.cartaoSus,
      record.paciente.nomeMae
    ];

    for (const value of values) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    }

    const actionCell = document.createElement("td");
    const searchButton = document.createElement("button");
    searchButton.className = "record-open-button";
    searchButton.type = "button";
    searchButton.dataset.recordSearch = recordNumber;
    searchButton.textContent = "Buscar prontuário";
    actionCell.append(searchButton);
    row.append(actionCell);
    documentsList.append(row);
  }

  documentsEmpty.hidden = records.length > 0;
}

function renderAdminRecords() {
  adminRecordList.replaceChildren();

  for (const [recordNumber, record] of Object.entries(demoRecords)) {
    const item = document.createElement("article");
    item.className = "admin-record-row";
    const identity = document.createElement("div");
    identity.className = "admin-record-identity";
    const code = document.createElement("strong");
    code.textContent = recordNumber;
    const mother = document.createElement("span");
    mother.textContent = record.paciente.nomeMae;
    identity.append(code, mother);

    const identifiers = document.createElement("div");
    identifiers.className = "admin-record-identifiers";
    const cpf = document.createElement("span");
    cpf.textContent = `CPF: ${record.paciente.cpf}`;
    const sus = document.createElement("span");
    sus.textContent = `Cartão SUS: ${record.paciente.cartaoSus}`;
    identifiers.append(cpf, sus);

    const location = document.createElement("span");
    location.className = "admin-record-location";
    location.textContent = record.documents.prontuario.location || "Localização pendente";

    const attachButton = document.createElement("button");
    attachButton.className = "admin-attach-button";
    attachButton.type = "button";
    attachButton.dataset.attachRecord = recordNumber;
    const attachmentTotal = (sessionAttachments.get(recordNumber) || []).length;
    attachButton.textContent = attachmentTotal ? `Anexos (${attachmentTotal})` : "Anexar arquivos";

    item.append(identity, identifiers, location, attachButton);
    adminRecordList.append(item);
  }

  const count = String(Object.keys(demoRecords).length);
  document.querySelector("#records-count").textContent = count;
  document.querySelector("#admin-record-count").textContent = count;
}

function populateAttachmentRecordOptions(selectedRecord = "") {
  const recordNumbers = Object.keys(demoRecords);
  for (const select of [attachmentRecordSelect, attachmentListRecordSelect]) {
    const currentValue = selectedRecord || select.value;
    select.replaceChildren();

    for (const recordNumber of recordNumbers) {
      const option = document.createElement("option");
      option.value = recordNumber;
      option.textContent = `${recordNumber} · ${demoRecords[recordNumber].paciente.nomeMae}`;
      select.append(option);
    }

    select.value = recordNumbers.includes(currentValue) ? currentValue : recordNumbers[0];
  }
}

function renderAttachments(recordNumber = attachmentListRecordSelect.value) {
  const files = sessionAttachments.get(recordNumber) || [];
  attachmentList.replaceChildren();
  attachmentCount.textContent = String(files.length);
  attachmentEmpty.hidden = files.length > 0;
  document.querySelector("#attachment-list-title").textContent = `Anexos de ${recordNumber}`;

  for (const attachment of files) {
    const item = document.createElement("div");
    item.className = "attachment-item";
    const category = document.createElement("strong");
    category.textContent = attachment.category;
    const fileName = document.createElement("span");
    fileName.className = "attachment-file-name";
    fileName.textContent = attachment.file.name;
    const fileSize = document.createElement("span");
    fileSize.className = "attachment-file-size";
    fileSize.textContent = `${(attachment.file.size / (1024 * 1024)).toFixed(2)} MB`;
    const actions = document.createElement("div");
    actions.className = "attachment-item-actions";

    const downloadButton = document.createElement("button");
    downloadButton.type = "button";
    downloadButton.dataset.downloadAttachment = attachment.id;
    downloadButton.textContent = "Baixar";
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.dataset.removeAttachment = attachment.id;
    removeButton.textContent = "Remover";
    actions.append(downloadButton, removeButton);
    item.append(category, fileName, fileSize, actions);
    attachmentList.append(item);
  }
}

function openAttachmentForm(recordNumber = attachmentListRecordSelect.value) {
  populateAttachmentRecordOptions(recordNumber);
  attachmentForm.hidden = false;
  attachmentRecordSelect.value = recordNumber;
  attachmentFilesInput.focus();
}

function closeAttachmentForm() {
  attachmentForm.reset();
  attachmentForm.hidden = true;
}

function navigateTo(route, updateHash = true) {
  const validRoutes = ["inicio", "prontuarios", "documentos", "administrador", "busca", "historico"];
  if (!validRoutes.includes(route)) return;

  const isRecordsPage = route === "prontuarios";
  const isDocumentsPage = route === "documentos";
  const isAdminPage = route === "administrador";
  overviewView.hidden = isRecordsPage || isDocumentsPage || isAdminPage;
  recordsView.hidden = !isRecordsPage;
  documentsView.hidden = !isDocumentsPage;
  adminView.hidden = !isAdminPage;

  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.dataset.route === route;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (updateHash && window.location.hash !== `#${route}`) {
    window.location.hash = route;
  }

  if (route === "busca") {
    window.setTimeout(() => recordInput.focus(), 0);
  } else if (route === "historico") {
    document.querySelector("#historico").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function consultArchive(request) {
  if (!request.prontuario || !request.tipo_documento) {
    return {
      status: "dados_invalidos",
      documento_disponivel: false,
      mensagem: "Informe o número do prontuário e o tipo de documento."
    };
  }

  if (!request.usuario_autorizado) {
    return {
      status: "nao_autorizado",
      documento_disponivel: false,
      mensagem: "Esta consulta não pode ser realizada sem autorização."
    };
  }

  const recordEntry = findDemoRecord(request.prontuario);
  if (!recordEntry) {
    return {
      status: "nao_localizado",
      documento_disponivel: false,
      mensagem: "Não encontrei resultado com os dados informados."
    };
  }

  const [recordNumber, record] = recordEntry;
  const document = record.documents[request.tipo_documento];
  if (!document || !document.available) {
    return {
      status: "nao_localizado",
      documento_disponivel: false,
      identificacao: recordNumber,
      paciente: record.paciente,
      mensagem: `O código de teste existe, mas não há ${documentNames[request.tipo_documento].toLowerCase()} disponível na base simulada.`
    };
  }

  return {
    status: "localizado",
    documento_disponivel: true,
    identificacao: recordNumber,
    paciente: record.paciente,
    localizacao: document.location,
    mensagem: "O documento fictício foi localizado."
  };
}

function appendMessage(text, kind) {
  const message = document.createElement("div");
  message.className = `message ${kind === "user" ? "user-message" : "assistant-message"}`;

  if (kind !== "user") {
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "✦";
    message.append(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  content.append(paragraph);
  message.append(content);
  conversation.append(message);
  conversation.scrollTop = conversation.scrollHeight;
  return content;
}

function appendResult(content, request, result) {
  const card = document.createElement("div");
  const found = result.status === "localizado";
  const unauthorized = result.status === "nao_autorizado";
  card.className = `result-card${found ? "" : " not-found"}`;

  const heading = document.createElement("h3");
  heading.textContent = found
    ? "Documento localizado"
    : unauthorized
      ? "Acesso não autorizado"
      : "Consulta sem correspondência";
  card.append(heading);

  const fields = [
    ["Status", found ? "Localizado" : result.status === "nao_autorizado" ? "Não autorizado" : "Não localizado"],
    ["Tipo de documento", documentNames[request.tipo_documento]]
  ];
  if (result.identificacao && result.paciente) {
    fields.push(
      ["Código fictício", result.identificacao],
      ["CPF fictício", result.paciente.cpf],
      ["Cartão do SUS fictício", result.paciente.cartaoSus],
      ["Nome da mãe fictício", result.paciente.nomeMae]
    );
  }
  if (found) fields.push(["Localização simulada", result.localizacao]);

  for (const [label, value] of fields) {
    const row = document.createElement("div");
    row.className = "result-row";
    const name = document.createElement("span");
    name.textContent = label;
    const detail = document.createElement("strong");
    detail.textContent = value;
    row.append(name, detail);
    card.append(row);
  }

  content.append(card);
}

function addHistoryItem(request, result) {
  const emptyState = historyList.querySelector(".empty-state");
  if (emptyState) emptyState.remove();

  const item = document.createElement("div");
  item.className = "history-item";
  const found = result.status === "localizado";
  const unauthorized = result.status === "nao_autorizado";
  const recordNumber = unauthorized
    ? ""
    : result.identificacao || findDemoRecord(request.prontuario)?.[0];
  const icon = document.createElement("span");
  icon.className = `history-status${found ? "" : " missing"}`;
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = found ? "✓" : "!";

  const description = document.createElement("div");
  const identifier = document.createElement("strong");
  identifier.textContent = unauthorized
    ? "Consulta não autorizada"
    : recordNumber
      ? recordNumber
      : "Código sem correspondência";
  const type = document.createElement("small");
  type.textContent = documentNames[request.tipo_documento];
  description.append(identifier, type);

  const time = document.createElement("span");
  time.className = "history-time";
  time.textContent = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
  item.append(icon, description, time);
  historyList.prepend(item);
  sessionHistory.unshift({
    record: result.identificacao || "",
    document: documentNames[request.tipo_documento],
    status: result.status,
    time: new Date()
  });
  updateHistoryCount();
}

function updateHistoryCount() {
  const count = historyList.querySelectorAll(".history-item").length;
  historyCount.textContent = String(count);
  clearHistoryButton.disabled = count === 0;
}

function renderEmptyHistory() {
  const emptyState = document.createElement("div");
  emptyState.className = "empty-state";
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "◷";
  const message = document.createElement("p");
  message.textContent = "Suas consultas aparecerão aqui durante esta sessão.";
  emptyState.append(icon, message);
  historyList.replaceChildren(emptyState);
  updateHistoryCount();
}

function resetConversation() {
  conversation.replaceChildren();

  const message = document.createElement("div");
  message.className = "message assistant-message";
  const avatar = document.createElement("span");
  avatar.className = "message-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "✦";

  const content = document.createElement("div");
  content.className = "message-content";
  const greeting = document.createElement("p");
  greeting.textContent = "Olá! Sou a HGR Assistente. Como posso ajudar?";
  const instructions = document.createElement("p");
  instructions.append("Informe um ");
  const emphasis = document.createElement("strong");
  emphasis.textContent = "número de prontuário fictício";
  instructions.append(emphasis, " e o tipo de documento. Esta demonstração consulta apenas uma base local fictícia.");
  content.append(greeting, instructions);
  message.append(avatar, content);
  conversation.append(message);
  recordInput.value = "";
  recordInput.focus();
}

function downloadReport() {
  if (sessionHistory.length === 0) {
    showToast("Ainda não há consultas para exportar.");
    return;
  }

  const columns = ["Horário", "Código fictício", "Documento", "Status"];
  const rows = sessionHistory.map((entry) => [
    new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(entry.time),
    entry.record || "Não informado",
    entry.document,
    entry.status
  ]);
  const escapeCsv = (value) => `"${String(value).replace(/"/g, '""')}"`;
  const csv = [columns, ...rows].map((row) => row.map(escapeCsv).join(";")).join("\r\n");
  const file = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = `hgr-consultas-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  showToast("Relatório da sessão baixado.");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 3500);
}

function formatCpf(value) {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}

function formatSusCard(value) {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/^(\d{3})(\d{4})(\d{4})(\d{4})$/, "$1 $2 $3 $4");
}

function nextDemoRecordNumber() {
  const highestNumber = Object.keys(demoRecords).reduce((highest, recordNumber) => {
    const match = /^TESTE-(\d+)$/.exec(recordNumber);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0);
  return `TESTE-${String(highestNumber + 1).padStart(4, "0")}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const request = {
    prontuario: recordInput.value.trim().toUpperCase(),
    tipo_documento: documentSelect.value,
    solicitacao: "Consultar disponibilidade",
    usuario_autorizado: authorizedToggle.checked
  };

  if (!request.prontuario) {
    recordInput.focus();
    showToast("Informe um código de prontuário fictício para continuar.");
    return;
  }

  const matchedRecord = request.usuario_autorizado ? findDemoRecord(request.prontuario) : null;
  const safeIdentifier = matchedRecord
    ? matchedRecord[0]
    : "Consulta de código informado";
  appendMessage(`${safeIdentifier} · ${documentNames[request.tipo_documento]}`, "user");
  submitButton.disabled = true;
  submitButton.textContent = "Consultando...";

  window.setTimeout(() => {
    const result = consultArchive(request);
    const responseText = result.status === "localizado"
      ? "Prontuário localizado com sucesso. A localização abaixo é fictícia."
      : result.status === "nao_autorizado"
        ? result.mensagem
        : result.status === "nao_localizado"
          ? `${result.mensagem} Confira o código ou o tipo de documento.`
          : result.mensagem;
    const content = appendMessage(responseText, "assistant");
    appendResult(content, request, result);
    addHistoryItem(request, result);

    consultationCount += 1;
    searchCount.textContent = String(consultationCount);
    submitButton.disabled = false;
    submitButton.innerHTML = "<span aria-hidden='true'>⌕</span> Consultar arquivo";
    recordInput.value = "";
    recordInput.focus();
  }, 250);
});

document.querySelectorAll(".example-chip").forEach((button) => {
  button.addEventListener("click", () => {
    recordInput.value = button.dataset.record;
    if (button.dataset.record === "TESTE-0001") documentSelect.value = "prontuario";
    if (button.dataset.record === "TESTE-0002") documentSelect.value = "alta";
    form.requestSubmit();
  });
});

clearHistoryButton.addEventListener("click", () => {
  sessionHistory = [];
  renderEmptyHistory();
  showToast("Histórico desta sessão limpo.");
});

newConversationButton.addEventListener("click", resetConversation);
exportReportButton.addEventListener("click", downloadReport);

openRegisterFormButton.addEventListener("click", () => {
  registerForm.hidden = false;
  registerForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  document.querySelector("#register-cpf").focus();
});

function closeRegisterForm() {
  registerForm.reset();
  registerForm.hidden = true;
}

cancelRegisterButton.addEventListener("click", closeRegisterForm);
closeRegisterFormButton.addEventListener("click", closeRegisterForm);

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const cpfDigits = document.querySelector("#register-cpf").value.replace(/\D/g, "");
  const susDigits = document.querySelector("#register-sus").value.replace(/\D/g, "");
  const motherName = document.querySelector("#register-mother").value.trim();

  if (cpfDigits.length !== 11) {
    showToast("Informe um CPF fictício com 11 dígitos.");
    document.querySelector("#register-cpf").focus();
    return;
  }
  if (susDigits.length !== 15) {
    showToast("Informe um Cartão do SUS fictício com 15 dígitos.");
    document.querySelector("#register-sus").focus();
    return;
  }
  if (!motherName) {
    showToast("Informe o nome fictício da mãe.");
    document.querySelector("#register-mother").focus();
    return;
  }

  const cpf = formatCpf(cpfDigits);
  const cartaoSus = formatSusCard(susDigits);
  const duplicate = Object.values(demoRecords).some((record) =>
    normalizeIdentifier(record.paciente.cpf) === normalizeIdentifier(cpf) ||
    normalizeIdentifier(record.paciente.cartaoSus) === normalizeIdentifier(cartaoSus)
  );
  if (duplicate) {
    showToast("Esse CPF ou Cartão do SUS já existe na base fictícia.");
    return;
  }

  const recordNumber = nextDemoRecordNumber();
  demoRecords[recordNumber] = Object.freeze({
    status: "localizado",
    paciente: Object.freeze({ cpf, cartaoSus, nomeMae: motherName }),
    documents: Object.freeze({
      prontuario: { available: true, location: "Arquivo de demonstração · localização pendente" },
      exames: { available: false, location: "" },
      alta: { available: false, location: "" }
    })
  });

  renderRecordRows(recordsFilter.value);
  renderDocumentRows(documentsFilter.value);
  renderAdminRecords();
  populateAttachmentRecordOptions();
  closeRegisterForm();
  showToast(`Cadastro fictício criado como ${recordNumber}.`);
});

openAttachmentsButton.addEventListener("click", () => {
  openAttachmentForm();
  renderAttachments(attachmentListRecordSelect.value);
});

cancelAttachmentsButton.addEventListener("click", closeAttachmentForm);

attachmentRecordSelect.addEventListener("change", () => {
  attachmentListRecordSelect.value = attachmentRecordSelect.value;
  renderAttachments(attachmentRecordSelect.value);
});

attachmentListRecordSelect.addEventListener("change", () => {
  renderAttachments(attachmentListRecordSelect.value);
});

attachmentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const files = Array.from(attachmentFilesInput.files || []);
  const recordNumber = attachmentRecordSelect.value;
  const category = attachmentCategorySelect.value;
  const allowedExtensions = /\.(pdf|jpe?g|png)$/i;
  const allowedMimeTypes = new Set(["application/pdf", "image/jpeg", "image/png"]);
  const maxFileSize = 10 * 1024 * 1024;

  if (!files.length) {
    showToast("Selecione ao menos um arquivo fictício para anexar.");
    attachmentFilesInput.focus();
    return;
  }

  const invalidFile = files.find((file) => {
    const extensionAllowed = allowedExtensions.test(file.name);
    const mimeAllowed = !file.type || allowedMimeTypes.has(file.type.toLowerCase());
    return !extensionAllowed || !mimeAllowed || file.size === 0 || file.size > maxFileSize;
  });
  if (invalidFile) {
    showToast("Use arquivos PDF, JPG ou PNG com tamanho entre 1 byte e 10 MB.");
    attachmentFilesInput.focus();
    return;
  }

  const attachments = sessionAttachments.get(recordNumber) || [];
  for (const file of files) {
    attachmentSequence += 1;
    attachments.push({
      id: `attachment-${attachmentSequence}`,
      category,
      file
    });
  }
  sessionAttachments.set(recordNumber, attachments);

  attachmentFilesInput.value = "";
  renderAttachments(recordNumber);
  renderAdminRecords();
  showToast(`${files.length} arquivo(s) anexado(s) ao registro de demonstração.`);
});

attachmentList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const downloadButton = event.target.closest("[data-download-attachment]");
  const removeButton = event.target.closest("[data-remove-attachment]");
  const recordNumber = attachmentListRecordSelect.value;
  const attachments = sessionAttachments.get(recordNumber) || [];

  if (downloadButton) {
    const attachment = attachments.find((item) => item.id === downloadButton.dataset.downloadAttachment);
    if (!attachment) return;

    const fileUrl = URL.createObjectURL(attachment.file);
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = attachment.file.name;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
    return;
  }

  if (removeButton) {
    const remaining = attachments.filter((item) => item.id !== removeButton.dataset.removeAttachment);
    if (remaining.length) sessionAttachments.set(recordNumber, remaining);
    else sessionAttachments.delete(recordNumber);
    renderAttachments(recordNumber);
    renderAdminRecords();
    showToast("Anexo removido da sessão.");
  }
});

adminRecordList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-attach-record]");
  if (!button) return;

  const recordNumber = button.dataset.attachRecord;
  attachmentListRecordSelect.value = recordNumber;
  openAttachmentForm(recordNumber);
  renderAttachments(recordNumber);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    navigateTo(link.dataset.route);
  });
});

document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  navigateTo("inicio");
});

window.addEventListener("hashchange", () => {
  navigateTo(window.location.hash.slice(1), false);
});

recordsFilter.addEventListener("input", () => renderRecordRows(recordsFilter.value));
documentsFilter.addEventListener("input", () => renderDocumentRows(documentsFilter.value));

function searchByDemoRecord(recordNumber) {
  recordInput.value = recordNumber;
  documentSelect.value = "prontuario";
  navigateTo("busca");
  form.requestSubmit();
}

recordsList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-record-search]");
  if (!button) return;

  searchByDemoRecord(button.dataset.recordSearch);
});

documentsList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("[data-record-search]");
  if (!button) return;

  searchByDemoRecord(button.dataset.recordSearch);
});

renderRecordRows();
renderDocumentRows();
populateAttachmentRecordOptions();
renderAttachments();
renderAdminRecords();
navigateTo(window.location.hash.slice(1) || "inicio", false);
