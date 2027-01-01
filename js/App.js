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
    template() {
        return `
            <div class="app">
                <header>
                    <img class="logo" src="./images/cart-logo.png" alt="Logo">
                    <h1>AFRO PIXEL</h1>
                    <h2>LA RÉFÉRENCE DANS LA VENTE D'IMAGES DE QUALITÉ</h2>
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