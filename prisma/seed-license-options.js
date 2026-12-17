/**
 * Catalogue des options de licence, app par app.
 *
 * Ce fichier ne sert qu'à poser les options connues au moment du déploiement :
 * la source de vérité au quotidien, c'est la base, éditable depuis la fiche
 * App du dashboard (onglet « Options de licence »). Le script est donc
 * idempotent et n'efface jamais une option ajoutée à la main — contrairement
 * au seed des fonctionnalités marketing, qui lui remplace tout.
 *
 * `code` est un contrat avec le binaire de l'app : c'est la chaîne que l'app
 * teste (customSales : `licenseService.hasFeature('deliveryNotes')`). Un code
 * inventé ici ne produira rien côté app, sans aucun message d'erreur.
 *
 * Exécution : docker exec customapps-api node prisma/seed-license-options.js
 */
import { PrismaClient } from '@prisma/client';
import { pathToFileURL } from 'url';

// Indexé par code d'app (App.code), pas par nom.
export const LICENSE_OPTIONS = {
  // customSales
  CS: [
    {
      code: 'deliveryNotes',
      label: 'Saisie de BL',
      description:
        "Autorise la création de bons de livraison dans l'app, comme une commande ou un devis. "
        + 'La pièce part en EDI avec la nature BONCLI ; elle ne transforme pas une commande existante.',
    },
  ],
};

/**
 * Pose les options manquantes et met à jour le libellé / la description de
 * celles qui existent déjà. Ne supprime rien.
 */
export async function seedLicenseOptions(prisma) {
  let created = 0;
  let updated = 0;

  for (const [appCode, options] of Object.entries(LICENSE_OPTIONS)) {
    const app = await prisma.app.findUnique({ where: { code: appCode } });
    if (!app) {
      console.warn(`[options] app ${appCode} absente — ignorée`);
      continue;
    }

    for (let i = 0; i < options.length; i++) {
      const { code, label, description } = options[i];
      const existing = await prisma.appOption.findUnique({
        where: { appId_code: { appId: app.id, code } },
      });

      if (existing) {
        await prisma.appOption.update({
          where: { id: existing.id },
          data: { label, description: description || '' },
        });
        updated++;
      } else {
        await prisma.appOption.create({
          data: { appId: app.id, code, label, description: description || '', order: i + 1 },
        });
        created++;
      }
    }

    console.log(`[options] ${app.name} (${appCode}) — ${options.length} option(s) au catalogue`);
  }

  return { created, updated };
}

// Exécution directe en ligne de commande.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const prisma = new PrismaClient();
  seedLicenseOptions(prisma)
    .then(({ created, updated }) => {
      console.log(`[options] ${created} créée(s), ${updated} mise(s) à jour.`);
    })
    .catch((e) => {
      console.error('[options] échec :', e);
      process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
}
