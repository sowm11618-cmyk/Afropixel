import { Component } from "../core/Components.js";

export class Panier extends Component {
    // props = { images, panier, onRetour }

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

        return `
            <section class="page_panier">
                <div class="entete_panier">
                    <h2>Mon panier</h2>
                    <button class="bouton_retour">← Retour aux produits</button>
                </div>

                <div class="liste_panier">
                    <p class="panier_vide">Les articles du panier arrivent à l'étape 3.</p>
                </div>

                <div class="total_panier">
                    <p>Nombre d'images : <strong>${nombre}</strong></p>
                    <p>Montant total : <strong>${montant.toLocaleString("fr-FR")} CFA</strong></p>
                </div>
            </section>
        `;
    }

    bindEvents(element) {
        const bouton = element.querySelector(".bouton_retour");

        bouton.addEventListener("click", () => {
            this.props.onRetour();     // on prévient App : on revient aux produits
        });
    }
}