import { WarpBrandBuilder, WarpChainEnv, WarpClientConfig } from '@joai/warps'
import { WarpbaseBrand } from '../types'

export const brand = async (config: WarpClientConfig): Promise<WarpbaseBrand> => ({
  info: await new WarpBrandBuilder(config)
    .setName('Laravel Forge')
    .setDescription({
      en: 'Manage <strong>servers</strong>, <strong>sites</strong>, <strong>domains</strong>, <strong>certificates</strong>, <strong>deployments</strong>, and <strong>site commands</strong> with the Laravel Forge API. Trigger deployments, inspect logs, and operate Forge servers and sites from chat.',
      de: 'Verwalte <strong>Server</strong>, <strong>Websites</strong>, <strong>Domains</strong>, <strong>Zertifikate</strong>, <strong>Deployments</strong> und <strong>Site-Befehle</strong> mit der Laravel-Forge-API. Starte Deployments, prüfe Logs und bediene Forge-Server und -Websites direkt im Chat.',
      es: 'Gestiona <strong>servidores</strong>, <strong>sitios</strong>, <strong>dominios</strong>, <strong>certificados</strong>, <strong>despliegues</strong> y <strong>comandos de sitio</strong> con la API de Laravel Forge. Inicia despliegues, revisa registros y opera servidores y sitios de Forge desde el chat.',
      fr: 'Gérez vos <strong>serveurs</strong>, <strong>sites</strong>, <strong>domaines</strong>, <strong>certificats</strong>, <strong>déploiements</strong> et <strong>commandes de site</strong> avec l’API Laravel Forge. Lancez des déploiements, consultez les journaux et pilotez vos serveurs et sites Forge depuis le chat.',
      it: 'Gestisci <strong>server</strong>, <strong>siti</strong>, <strong>domini</strong>, <strong>certificati</strong>, <strong>deployment</strong> e <strong>comandi del sito</strong> con l’API di Laravel Forge. Avvia deployment, controlla i log e gestisci server e siti Forge dalla chat.',
      ro: 'Gestionează <strong>servere</strong>, <strong>site-uri</strong>, <strong>domenii</strong>, <strong>certificate</strong>, <strong>deployment-uri</strong> și <strong>comenzi pentru site</strong> cu API-ul Laravel Forge. Pornește deployment-uri, verifică jurnalele și administrează serverele și site-urile Forge din chat.',
    })
    .setLogo('https://raw.githubusercontent.com/JoAiHQ/assets/refs/heads/main/apps/logos/laravel.svg')
    .setColors({ primary: '#FF2D20' })
    .setUrls({ web: 'https://forge.laravel.com' })
    .build(),
  contracts: {},
  destinations: {
    API_BASE: (env: WarpChainEnv) => 'https://forge.laravel.com/api',
  },
})
