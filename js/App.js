import { Component } from "./core/Components.js";
import { ImageCardList } from "./composants/ImageCardList.js";

export class App extends Component {
    constructor(props) {
        super(props);
        // props = { images }

        this.state = { panier: {} };   // { id de l'image : quantité }

        // La liste est créée UNE SEULE FOIS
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
        return `
            <div class="app">
                <header>
                    <h1>AFRO PIXEL</h1>
                    <h2>LA RÉFÉRENCE DANS LA VENTE D'IMAGES DE QUALITÉ</h2>
                    <p class="resume">
                        Articles : <strong>${this.nombreTotal()}</strong> -
                        Total : <strong>${this.montantTotal().toLocaleString("fr-FR")} CFA</strong>
                    </p>
                </header>
                <hr>
                <hr>
                <div class="emplacement_liste"></div>
            </div>
        `;
    }

    // Après chaque dessin, on remet la liste à son emplacement
    bindEvents(element) {
        const emplacement = element.querySelector(".emplacement_liste");
        this.liste.mount(emplacement);
    }
}