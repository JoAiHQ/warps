import { WarpBrandBuilder, WarpChainEnv, WarpClientConfig } from '@joai/warps'
import { WarpbaseBrand } from '../types'

export const brand = async (config: WarpClientConfig): Promise<WarpbaseBrand> => ({
  info: await new WarpBrandBuilder(config)
    .setName('JoAi')
    .setDescription({
      en: 'JoAi is an AI platform that runs your business: agents talk to customers, take bookings, sell, follow up, and handle everyday operations.',
      de: 'JoAi ist eine KI-Plattform, die dein Unternehmen am Laufen hält: Agenten sprechen mit Kunden, nehmen Buchungen an, verkaufen, halten Kontakt und erledigen den Alltag.',
      fr: "JoAi est une plateforme d'IA qui fait tourner votre entreprise : des agents échangent avec les clients, prennent des réservations, vendent, assurent le suivi et gèrent les opérations quotidiennes.",
      es: 'JoAi es una plataforma de IA que hace funcionar tu negocio: los agentes hablan con clientes, gestionan reservas, venden, hacen seguimiento y se encargan de las operaciones diarias.',
      it: 'JoAi è una piattaforma di intelligenza artificiale che fa funzionare la tua attività: gli agenti parlano con i clienti, gestiscono prenotazioni, vendono, seguono i contatti e si occupano delle operazioni quotidiane.',
      ro: 'JoAi este o platformă de AI care îți ține afacerea în mișcare: agenții vorbesc cu clienții, preiau rezervări, vând, țin legătura și se ocupă de operațiunile zilnice.',
    })
    .setLogo('https://raw.githubusercontent.com/JoAiHQ/assets/refs/heads/main/apps/logos/joai.svg')
    .setColors({ primary: '#98FF98', secondary: '#FFFF66' })
    .setUrls({ web: 'https://joai.ai' })
    .build(),
  contracts: {},
  destinations: {
    API_BASE: (env: WarpChainEnv) => {
      if (env === 'devnet') return 'https://devnet-api.joai.ai'
      if (env === 'testnet') return 'https://testnet-api.joai.ai'
      return 'https://api.joai.ai'
    },
  },
})
