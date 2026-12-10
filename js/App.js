import { Component } from "./core/Components.js";
import { ImageCardList } from "./composants/ImageCardList.js";

export class App extends Component {
    constructor(props) {
        super(props);

        this.state = { panier: {} };

        this.liste = new ImageCardList({
            images: this.props.images,
            onChange: (id, quantite) => this.changerQuantite(id, quantite)
        });
    }

    changerQuantite(id, quantite) {
        const panier = { ...this.state.panier };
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
    
    bindEvents(element) {
        const emplacement = element.querySelector(".emplacement_liste");
        this.liste.mount(emplacement);
    }
}