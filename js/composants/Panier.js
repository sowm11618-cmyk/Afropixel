import { Component } from "../core/Components.js";
import { LignePanier } from "./LignePanier.js";

export class Panier extends Component {
    // props = { images, panier, onChange, onRetour }

    template() {
        const { images, panier } = this.props;

        // On calcule le nombre d'images et le montant total
        let nombre = 0;
        let montant = 0;
        for (const image of images) {
            const quantite = panier[image.id] || 0;
            nombre += quantite;
            montant += image.prix * quantite;
        }

        // Si rien n'est choisi, on affiche un message dans la liste
        let contenuListe = "";
        if (nombre === 0) {
            contenuListe = `<p class="panier_vide">Votre panier est vide.</p>`;
        }

        return `
            <section class="page_panier">
                <div class="entete_panier">
                    <h2>Mon panier</h2>
                    <button class="bouton_retour">← Retour aux produits</button>
                </div>

                <div class="liste_panier">${contenuListe}</div>

                <div class="total_panier">
                    <p>Nombre d'images : <strong>${nombre}</strong></p>
                    <p>Montant total : <strong>${montant.toLocaleString("fr-FR")} CFA</strong></p>
                </div>
            </section>
        `;
    }

    bindEvents(element) {
        // Une LignePanier pour chaque image dont la quantité est > 0
        const liste = element.querySelector(".liste_panier");

        for (const image of this.props.images) {
            const quantite = this.props.panier[image.id] || 0;

            if (quantite > 0) {
                const ligne = new LignePanier({
                    image: image,
                    quantity: quantite,
                    onChange: this.props.onChange
                });
                ligne.mount(liste);
            }
        }

        // Bouton de retour
        element.querySelector(".bouton_retour").addEventListener("click", () => {
            this.props.onRetour();
        });
    }
}