import { Component } from "../core/Components.js";
import { ImageCard } from "./ImageCard.js";

export class ImageCardList extends Component {
    constructor(props) {
        super(props);
        // props = { images, onChange }

        // On crée les cartes UNE SEULE FOIS : elles gardent leur state
        // même quand la liste est redessinée.
        this.cartes = [];
        for (const image of this.props.images) {
            const carte = new ImageCard({
                image: image,
                quantity: 0,
                onChange: this.props.onChange    // on transmet la fonction du parent
            });
            this.cartes.push(carte);
        }
    }

    template() {
        return `<div class="liste_produits"></div>`;
    }

    // Après chaque dessin, on range les cartes dans la liste
    bindEvents(element) {
        for (const carte of this.cartes) {
            carte.mount(element);
        }
    }
}