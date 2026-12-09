import { Component } from "../core/Component.js";

export class ImageCard extends Component {
    constructor(props) {
        super(props);
        // props = { image, quantity, onChange }
        this.state = { quantity: props.quantity ?? 0 };
    }

    template() {
        const { image } = this.props;

        return `
            <article class="forme_carte_produit">
                <img class="image_produit" src="${image.url}" alt="${image.nom}">
                <div>${image.nom}</div>
                <div>${image.prix.toLocaleString("fr-FR")} CFA</div>
                <div class="div_actions">
                    <button data-action="ajouter">+</button>
                    <span class="quantite">${this.state.quantity}</span>
                    <button data-action="retirer">-</button>
                </div>
            </article>
        `;
    }

    // Change la quantité, puis prévient le parent
    changer(nouvelleQuantite) {
        this.setState({ quantity: nouvelleQuantite });
        this.props.onChange(this.props.image.id, nouvelleQuantite);
    }

    bindEvents(element) {
        element.addEventListener("click", (event) => {
            const bouton = event.target.closest("[data-action]");

            if (bouton === null) {
                return;                      // clic à côté d'un bouton
            }

            if (bouton.dataset.action === "ajouter") {
                this.changer(this.state.quantity + 1);
            } else if (this.state.quantity > 0) {
                this.changer(this.state.quantity - 1);
            }
        });
    }
}