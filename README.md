# customApps

Plateforme centrale de gestion des licences, clients et branding pour customSales.

## Architecture

```
customapps/
├── src/            # API Node.js/Express (port 3500)
├── prisma/         # Schema + migrations + seed MariaDB
├── dashboard/      # Dashboard admin (React + Vite + Tailwind)
├── website/        # Site vitrine (Astro + Tailwind)
├── keys/           # Clés RSA pour signature JWT licences
└── docker-compose.yml
```

## Services & domaines

| Service   | Domaine               | Description                        |
|-----------|------------------------|------------------------------------|
| api       | api.${DOMAIN}          | API REST (licences, admin, contact)|
| dashboard | admin.${DOMAIN}        | Dashboard admin React              |
| website   | ${DOMAIN}              | Site vitrine Astro                 |
| db        | interne (dbnet)        | MariaDB 11                         |

Le domaine est configurable via la variable `DOMAIN` dans `.env` (par defaut : `customapps.fr`).

## Installation sur le VPS

### Prérequis

- Docker + Docker Compose
- Traefik configuré avec le réseau `traefik` et le certresolver `letsencrypt`
- Stack MariaDB existant accessible via le réseau `dbtesting` (host: `db`)

### 1. Cloner et configurer

```bash
git clone <repo-url> customapps
cd customapps
```

### 2. Configurer l'environnement

```bash
cp .env.example .env
nano .env
```

Adapter les variables :

```env
# Base de données (host = db sur le réseau dbtesting)
DATABASE_URL="mysql://customapps:MOT_DE_PASSE@db:3306/customapps_central"

# Domaine
DOMAIN=customapps.fr

# Serveur
PORT=3500
NODE_ENV=production

# Secret JWT admin (générer avec: openssl rand -hex 32)
ADMIN_JWT_SECRET="votre-secret-aleatoire"

# Clés RSA licence
LICENSE_PRIVATE_KEY_PATH="./keys/private.pem"
LICENSE_PUBLIC_KEY_PATH="./keys/public.pem"
```

### 3. Créer la base dans le stack MariaDB existant

```bash
docker exec -it db mariadb -u root -p -e "
  CREATE DATABASE IF NOT EXISTS customapps_central;
  CREATE USER IF NOT EXISTS 'customapps'@'%' IDENTIFIED BY 'MOT_DE_PASSE';
  GRANT ALL ON customapps_central.* TO 'customapps'@'%';
  FLUSH PRIVILEGES;
"
```

### 4. Générer les clés RSA (première installation uniquement)

```bash
# Installer les dépendances localement pour le script
npm install
node src/utils/generateKeys.js
```

Les fichiers `keys/private.pem` et `keys/public.pem` sont créés.
Le fichier `public.pem` sera aussi embarqué dans l'app mobile pour la vérification offline.

### 5. Lancer les services

```bash
docker compose up -d --build
```

### 6. Seed initial

Le schéma n'a rien à appliquer à la main : le conteneur lance `start.sh`, qui
exécute `prisma db push` à **chaque démarrage**. Un changement de
`schema.prisma` est donc en base dès le `docker compose up -d --build`. Le
projet n'utilise pas les migrations Prisma (pas de dossier `prisma/migrations`),
et le client Prisma est généré pendant le build de l'image.

```bash
# Seed (admin + premier client Maurer) — première installation uniquement
docker exec customapps-api node prisma/seed.js
```

Identifiants admin par défaut :
- Email : `admin@customapps.fr`
- Mot de passe : `admin123`
- Code licence Maurer : `SS-MAUR-INIT-0001`

### 7. Vérifier

```bash
# Health check
curl https://api.customapps.fr/api/health

# Dashboard
open https://admin.customapps.fr

# Site vitrine
open https://customapps.fr
```

## Développement local

```bash
# Installer les dépendances
npm install

# MariaDB n'est pas dans ce compose : c'est le conteneur `db` d'un autre stack,
# joint par le réseau externe `dbnetprod`. En local, pointer DATABASE_URL
# du .env vers l'instance de son choix (localhost:3306, par exemple).

# Créer / mettre à jour les tables à partir de schema.prisma
npx prisma db push

# Seed
node prisma/seed.js

# Lancer l'API
npm run dev

# Lancer le dashboard (dans un autre terminal)
cd dashboard && npm run dev

# Lancer le site vitrine (dans un autre terminal)
cd website && npm run dev
```

## Options de licence

Une app n'a pas le même métier que sa voisine : customSales fait des devis, des
commandes et des BL, customLocations n'en fait aucun. Les options activables
sont donc déclarées **app par app** (table `app_options`, onglet « Options de
licence » de la fiche App), puis cochées **licence par licence** sur la fiche
d'une licence, qui n'affiche que le catalogue de son app.

Une option cochée part dans le claim `features` du JWT de licence. L'app la
relit à chaque heartbeat et au démarrage depuis son stockage local, donc le
réglage vaut aussi hors ligne, et cocher une option la propage aux tablettes
sans réactivation.

Le champ **code** est un contrat avec le binaire de l'app : c'est la chaîne
qu'elle teste, par exemple `licenseService.hasFeature('deliveryNotes')` dans
customSales. Un code qui ne correspond à rien côté app ne produira rien, sans
message d'erreur. Rien n'est coché d'office : une licence nouvellement créée
n'a aucune option.

Le catalogue connu au moment du déploiement se (re)pose avec :

```bash
docker exec customapps-api node prisma/seed-license-options.js
```

Le script est idempotent et ne supprime rien : les options ajoutées depuis le
dashboard survivent. Retirer une option du catalogue ne la retire pas des
licences qui la portent — leur fiche la montre alors comme code hors
catalogue, conservé tel quel, et l'app continue de l'appliquer.

## Commandes utiles

```bash
# Voir les logs
docker compose logs -f api

# Relancer après modification
docker compose up -d --build api

# Ouvrir Prisma Studio (exploration de la base)
npx prisma studio

# Appliquer un changement de schema.prisma à la base locale
# (en production, start.sh le fait au démarrage du conteneur)
npx prisma db push
```

## API Endpoints

### Publics (app mobile)
- `POST /api/licenses/activate` — activer une licence
- `POST /api/licenses/heartbeat` — rafraîchir le token. Refus `403` avec `code` :
  `LICENSE_INACTIVE` (licence désactivée/révoquée) ou `DEVICE_DEACTIVATED` (appareil désactivé
  dans l'onglet Appareils — plus de token rafraîchi ; une nouvelle activation le réactive)
- `GET  /api/licenses/config` — récupérer la config branding

### Publics (site vitrine)
- `POST /api/contact` — envoyer une demande de contact/démo

### Admin (JWT requis)
- `POST /api/admin/auth/login` — connexion admin
- `CRUD /api/admin/companies` — gestion entreprises
- `CRUD /api/admin/licenses` — gestion licences
- `POST /api/admin/licenses/:id/revoke` — révoquer
- `POST /api/admin/licenses/:id/renew` — renouveler
- `GET  /api/admin/analytics/overview` — KPIs
- `GET  /api/admin/analytics/usage` — usage
- `GET  /api/admin/contacts` — demandes de contact
