const API_URL = "http://127.0.0.1:8000/api/livres";

const alertBox = document.getElementById("alertBox");
const form = document.getElementById("livreForm");
const formTitle = document.getElementById("formTitle");
const cancelBtn = document.getElementById("cancelBtn");
const tbody = document.getElementById("livresTableBody");

const fields = {
  id: document.getElementById("livreId"),
  titre: document.getElementById("titre"),
  auteur: document.getElementById("auteur"),
  prix: document.getElementById("prix"),
  quantite: document.getElementById("quantite"),
};

function showAlert(message, type = "success") {
  alertBox.textContent = message;
  alertBox.className = `alert alert-${type}`;
}

function resetForm() {
  form.reset();
  fields.id.value = "";
  formTitle.textContent = "Ajouter un livre";
  cancelBtn.classList.add("d-none");
}

async function loadLivres() {
  const res = await fetch(API_URL, { headers: { Accept: "application/json" } });
  const json = await res.json();
  const livres = json.data ?? [];

  tbody.innerHTML = livres.map((livre) => `
    <tr>
      <td>${livre.id}</td>
      <td>${livre.titre}</td>
      <td>${livre.auteur}</td>
      <td>${Number(livre.prix).toFixed(2)}</td>
      <td>${livre.quantite}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editLivre(${livre.id})">Modifier</button>
        <button class="btn btn-sm btn-danger" onclick="deleteLivre(${livre.id})">Supprimer</button>
      </td>
    </tr>
  `).join("");
}

window.editLivre = async function (id) {
  const res = await fetch(`${API_URL}/${id}`, { headers: { Accept: "application/json" } });
  if (!res.ok) return showAlert("Livre introuvable.", "danger");

  const { data } = await res.json();
  fields.id.value = data.id;
  fields.titre.value = data.titre;
  fields.auteur.value = data.auteur;
  fields.prix.value = data.prix;
  fields.quantite.value = data.quantite;
  formTitle.textContent = `Modifier le livre #${data.id}`;
  cancelBtn.classList.remove("d-none");
};

window.deleteLivre = async function (id) {
  if (!confirm("Confirmer la suppression de ce livre ?")) return;

  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
  });
  const data = await res.json();

  if (!res.ok) return showAlert(data.message || "Erreur lors de la suppression.", "danger");
  showAlert(data.message || "Livre supprimé.", "success");
  loadLivres();
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = fields.id.value;
  const payload = {
    titre: fields.titre.value.trim(),
    auteur: fields.auteur.value.trim(),
    prix: Number(fields.prix.value),
    quantite: Number(fields.quantite.value),
  };

  const url = id ? `${API_URL}/${id}` : API_URL;
  const method = id ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    const details = data.errors ? Object.values(data.errors).flat().join(" | ") : data.message;
    return showAlert(details || "Erreur de validation.", "danger");
  }

  showAlert(id ? "Livre mis à jour." : "Livre ajouté.", "success");
  resetForm();
  loadLivres();
});

cancelBtn.addEventListener("click", resetForm);

loadLivres();