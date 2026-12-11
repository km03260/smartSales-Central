# customApps — Charte graphique du logo

Logo retenu : **piste 02 « Grille modulaire »**. C'est une grille de 4 tuiles d'apps. Trois tuiles sont alignées. La quatrième, en ambre et tournée de 14°, sort du rang : c'est l'app faite sur mesure pour le client.

Canevas de design (modifiable) : https://claude.ai/artifact/QYmef6EyYGSXKVQGo48hgh
Planches hors ligne : `planches-logo.html`. Ouvre-le dans un navigateur ; il faut Internet pour charger les polices.

---

## 1. Couleurs

| Rôle | Nom | HEX | RGB | Usage |
|---|---|---|---|---|
| Principale | Indigo | `#4F46E5` | 79, 70, 229 | Tuiles de l'icône, fond de l'icône d'app, liens, boutons |
| Accent | Ambre | `#F59E0B` | 245, 158, 11 | Tuile « sur mesure », accents ponctuels uniquement |
| Texte | Encre | `#111827` | 17, 24, 39 | Logotype sur fond clair, texte courant, version monochrome |
| Principale sur fond sombre | Indigo clair | `#818CF8` | 129, 140, 248 | Tuiles de l'icône sur fond sombre |
| Fond sombre | Nuit | `#0F172A` | 15, 23, 42 | Fond des versions sombres |
| Fond clair | Gris perle | `#F5F5F7` | 245, 245, 247 | Fond des pages et planches |
| Texte secondaire | Gris ardoise | `#4B5563` | 75, 85, 99 | Légendes, textes d'appoint |
| Bordure | Gris clair | `#E5E7EB` | 229, 231, 235 | Contours de cartes, séparateurs |
| Blanc | Blanc | `#FFFFFF` | 255, 255, 255 | Logotype sur fond sombre, tuiles de l'icône d'app |

Règles :
- L'ambre ne sert qu'à la tuile décalée et à de petits accents. On ne l'utilise jamais en grand aplat ni pour du texte sur fond blanc, car il manque de contraste.
- Sur fond sombre, les tuiles passent en indigo clair `#818CF8`. La tuile ambre ne change pas.

## 2. Typographie

- **Logotype** : Space Grotesk (Google Fonts, licence libre OFL).
  - « custom » en Regular 400, « Apps » en Bold 700.
  - Toujours collé, en un seul mot, avec un « c » minuscule et un « A » majuscule : **customApps**.
  - Approche (letter-spacing) : −0,03 em.
- **Titres** : Space Grotesk Bold 700, approche −0,02 em.
- **Texte courant et interface** : Inter (400, 500, 600).

## 3. Déclinaisons

| Version | Quand l'utiliser |
|---|---|
| Horizontale (icône + nom) | Usage par défaut : site, en-tête, documents, signatures |
| Empilée (icône au-dessus du nom) | Espaces carrés : réseaux sociaux, goodies, écran de démarrage |
| Icône seule | Quand la place manque ou que la marque est déjà connue |
| Icône d'app (tuiles blanches sur carré indigo à coins arrondis) | Stores, écran d'accueil mobile, PWA |
| Favicon | Onglets de navigateur (32 et 16 px) |
| Monochrome noir / blanc | Impression une couleur, tampon, gravure, fonds photo |

Proportions de la version horizontale : l'icône fait environ **1,6 × la hauteur du texte**. Par exemple, une icône de 96 px va avec un logotype de 60 px. L'espace entre l'icône et le nom vaut environ 0,4 × la taille du texte.

## 4. Construction de l'icône

- Grille de référence de 72 × 72.
- 3 tuiles de 30 × 30, avec des coins arrondis de 8 et un espace de 6 entre elles.
- La 4e tuile mesure 28 × 28, avec des coins arrondis de 8. Elle est tournée de **+14°** autour de son centre (55, 55).
- Icône d'app : carré de 128 × 128 avec des coins arrondis de 28. La grille est centrée, avec une marge de 28.

## 5. Zone de protection et tailles minimales

- **Zone de protection** : laisse vide autour du logo au moins la largeur d'une tuile, soit environ 40 % de la hauteur de l'icône.
- **Taille minimale** :
  - logo horizontal : 120 px de large à l'écran, 30 mm en impression ;
  - icône seule : 16 px. En dessous de 24 px, utilise le favicon fourni.

## 6. À ne pas faire

- Changer les couleurs ou remettre la tuile ambre dans l'alignement.
- Déformer, étirer, ajouter une ombre, un dégradé ou un contour.
- Écrire « CustomApps », « Custom Apps » ou « customapps ».
- Placer la version couleur sur une photo chargée : utilise alors la version monochrome blanche.

## 7. Fichiers fournis (dossier `branding/logo`)

| Fichier | Contenu |
|---|---|
| `icone-couleur.svg` / `icone-couleur-512.png` | Icône pour fond clair |
| `icone-fond-sombre.svg` | Icône pour fond sombre |
| `icone-noir.svg` / `icone-blanc.svg` | Icônes monochromes |
| `icone-app.svg` / `icone-app-1024.png` / `-512.png` / `-192.png` | Icône d'application (stores, PWA, manifest) |
| `favicon-32.png` / `favicon-16.png` | Favicons |
| `couleurs.css` | Variables CSS de la charte |
| `tokens.json` | Couleurs et typographie au format JSON (design tokens) |
| `planches-logo.html` | Les deux planches : logo retenu et 4 pistes explorées |
| `charte-graphique.md` | Ce document |

À venir : le logo complet (icône + nom) en SVG avec le texte vectorisé, pour qu'il s'affiche sans la police installée. En attendant, tu peux l'exporter en PNG ou en PDF depuis le canevas.
