import { Component } from "./core/Components.js";
import { ImageCardList } from "./composants/ImageCardList.js";

export class App extends Component {
    constructor(props) {
        super(props);
        // props = { images }

        this.state = {
            panier: {},          // { id de l'image : quantité }
            vue: "produits"      // "produits" ou "panier" (utilisé à l'étape 2)
        };

        this.liste = new ImageCardList({
            images: this.props.images,
            onChange: (id, quantite) => this.changerQuantite(id, quantite)
        });
    }

    // Appelée par une carte (via la liste) quand sa quantité change
    changerQuantite(id, quantite) {
        const panier = { ...this.state.panier };   // copie du panier
        panier[id] = quantite;
        this.setState({ panier: panier });
    }

    nombreTotal() {
        let total = 0;
        for (const id in this.state.panier) {
            total += this.state.panier[id];
        }
        return total;
    }

    montantTotal() {
        let total = 0;
        for (const image of this.props.images) {
            const quantite = this.state.panier[image.id] || 0;
            total += image.prix * quantite;
        }
        return total;
    }

    template() {
        const total = this.nombreTotal();

        return `
            <div class="app">
                <header>
                    <h1>AFRO PIXEL</h1>
                    <h2>LA RÉFÉRENCE DANS LA VENTE D'IMAGES DE QUALITÉ</h2>

                    <button class="bouton_panier" aria-label="Ouvrir le panier">
                        <img src="images/cart-logo.png" alt="Panier">
                        <span class="compteur ${total === 0 ? "cache" : ""}">${total}</span>
                    </button>
                </header>
                <hr>
                <hr>
                <div class="emplacement_liste"></div>
            </div>
        `;
    }

    bindEvents(element) {
        const emplacement = element.querySelector(".emplacement_liste");
        this.liste.mount(emplacement);
    }
}