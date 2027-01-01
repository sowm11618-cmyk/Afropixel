import { Component } from "../core/Components.js";

export class LignePanier extends Component {
    // props = { image, quantity, onChange }

    template() {
        const { image, quantity } = this.props;
        const sousTotal = image.prix * quantity;

        return `
            <div class="ligne_panier">
                <img src="${image.url}" alt="${image.nom}">
                <div class="infos_ligne">
                    <p>${image.nom}</p>
                    <p>${image.prix.toLocaleString("fr-FR")} CFA</p>
                    <p>Sous-total : ${sousTotal.toLocaleString("fr-FR")} CFA</p>
                </div>
                <div class="div_actions">
                    <button data-action="ajouter">+</button>
                    <span class="quantite">${quantity}</span>
                    <button data-action="retirer">-</button>
                </div>
            </div>
        `;
    }

    bindEvents(element) {
        element.addEventListener("click", (event) => {
            const bouton = event.target.closest("[data-action]");

            if (bouton === null) {
                return;                      // clic à côté des boutons
            }

            const { image, quantity } = this.props;

            if (bouton.dataset.action === "ajouter") {
                this.props.onChange(image.id, quantity + 1);
            } else if (quantity > 0) {
                this.props.onChange(image.id, quantity - 1);
            }
        });
    }
}