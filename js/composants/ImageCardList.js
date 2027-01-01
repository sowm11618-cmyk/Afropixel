import { Component } from "../core/Components.js";
import { ImageCard } from "./ImageCard.js";

export class ImageCardList extends Component {
    // props = { images, panier, onChange }

    constructor(props) {
        super(props);

        this.cartes = [];
        for (const image of this.props.images) {
            const carte = new ImageCard({
                image: image,
                quantity: this.props.panier[image.id] || 0,   // quantité venant du panier
                onChange: this.props.onChange
            });
            this.cartes.push(carte);
        }
    }

    template() {
        return `<div class="liste_produits"></div>`;
    }

    bindEvents(element) {
        for (const carte of this.cartes) {
            carte.mount(element);
        }
    }
}