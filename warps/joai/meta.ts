import type { WarpExtras } from '../types'

export const meta: Record<string, WarpExtras> = {
  'site-create': {
    keywords: { en: ['add website', 'website record', 'site reporting', 'shop site'], de: ['Website hinzufügen', 'Website-Eintrag', 'Website-Reporting', 'Shop-Website'] },
    useCases: { en: ['Add a website by name', 'Optionally store the public URL for a site you manage', 'Mark a site as shop for post-checkout return'], de: ['Eine Website per Name hinzufügen', 'Optional die öffentliche URL einer Website speichern', 'Website als Shop markieren für Rückkehr nach Checkout'] },
    category: 'productivity',
    faq: { en: [{ question: 'Does this publish a live sites.joai.ai app?', answer: 'No. It stores a website record you can report on. Use site-provision for a live brand site.' }, { question: 'What does type shop do?', answer: 'After payment, the JoAi thank-you page redirects buyers to that site URL.' }], de: [{ question: 'Veröffentlicht dies eine Live-App auf sites.joai.ai?', answer: 'Nein. Es speichert einen Website-Eintrag für Reporting. Für eine Live-Markenseite site-provision verwenden.' }, { question: 'Wofür ist Typ shop?', answer: 'Nach der Zahlung leitet die JoAi-Danke-Seite Käufer zu dieser Website-URL zurück.' }] },
  },
  'site-list': {
    keywords: { en: ['list sites', 'site portfolio', 'monthly report sites'], de: ['Websites auflisten', 'Website-Portfolio', 'Monatsbericht Websites'] },
    useCases: { en: ['Find site hashids and metrics config', 'See which sites have monthly report enabled'], de: ['Website-Hashids und Metrik-Konfiguration finden', 'Sehen welche Websites den Monatsbericht aktiviert haben'] },
    category: 'productivity',
  },
  'site-update': {
    keywords: { en: ['update site', 'custom domain', 'site metrics', 'monthly site report', 'uptime check path'], de: ['Website aktualisieren', 'eigene Domain', 'Website-Metriken', 'monatlicher Website-Bericht', 'Uptime-Prüfpfad'] },
    useCases: { en: ['Set a custom domain for a site', 'Attach a contact and metrics source/resource to a site', 'Enable or disable the monthly site report', 'Monitor a health-check path such as /health'], de: ['Eine eigene Domain für eine Website hinterlegen', 'Kontakt und Metrik-Quelle/-Ressource an eine Website hängen', 'Monatsbericht aktivieren oder deaktivieren', 'Einen Health-Check-Pfad wie /health überwachen'] },
    category: 'productivity',
    faq: { en: [{ question: 'How do I connect a custom domain to a site?', answer: 'Pass the bare hostname, for example example.com, as the custom domain. It must be unique across teams.' }], de: [{ question: 'Wie verbinde ich eine eigene Domain mit einer Website?', answer: 'Gib den nackten Hostname an, zum Beispiel example.com. Er muss teamübergreifend eindeutig sein.' }] },
  },
  'site-custom-domain-verify': {
    keywords: {
      en: ['verify custom domain', 'domain verification', 'DNS TXT verification', 'site domain'],
      de: ['eigene Domain verifizieren', 'Domain-Verifizierung', 'DNS-TXT-Verifizierung', 'Website-Domain'],
      es: ['verificar dominio personalizado', 'verificación de dominio', 'verificación TXT DNS', 'dominio del sitio'],
      fr: ['vérifier domaine personnalisé', 'vérification de domaine', 'vérification TXT DNS', 'domaine du site'],
      it: ['verifica dominio personalizzato', 'verifica dominio', 'verifica TXT DNS', 'dominio del sito'],
      ro: ['verifică domeniul personalizat', 'verificare domeniu', 'verificare TXT DNS', 'domeniul site-ului'],
    },
    useCases: {
      en: ['Confirm ownership after adding a custom domain', 'Finish setting up a site domain for sign-in and publishing', 'Troubleshoot a custom domain that is still pending'],
      de: ['Inhaberschaft nach dem Hinzufügen einer eigenen Domain bestätigen', 'Die Einrichtung einer Website-Domain für Anmeldung und Veröffentlichung abschließen', 'Eine eigene Domain prüfen, die noch ausstehend ist'],
      es: ['Confirmar la propiedad tras añadir un dominio personalizado', 'Terminar de configurar el dominio de un sitio para iniciar sesión y publicar', 'Revisar un dominio personalizado que sigue pendiente'],
      fr: ['Confirmer la propriété après l’ajout d’un domaine personnalisé', 'Terminer la configuration du domaine d’un site pour la connexion et la publication', 'Vérifier un domaine personnalisé encore en attente'],
      it: ['Confermare la proprietà dopo aver aggiunto un dominio personalizzato', 'Completare la configurazione del dominio di un sito per accesso e pubblicazione', 'Controllare un dominio personalizzato ancora in attesa'],
      ro: ['Confirmă proprietatea după adăugarea unui domeniu personalizat', 'Finalizează configurarea domeniului unui site pentru autentificare și publicare', 'Verifică un domeniu personalizat încă în așteptare'],
    },
    category: 'infrastructure',
    faq: {
      en: [
        { question: 'When should I verify a custom domain?', answer: 'After saving the domain on the site and adding the returned DNS TXT record or verification URL.' },
        { question: 'What happens after verification?', answer: 'The domain becomes trusted for site sign-in and delivery once DNS points to the site host.' },
      ],
      de: [
        { question: 'Wann sollte ich eine eigene Domain verifizieren?', answer: 'Nachdem du die Domain an der Website gespeichert und den zurückgegebenen DNS-TXT-Eintrag oder die Verifizierungs-URL angelegt hast.' },
        { question: 'Was passiert nach der Verifizierung?', answer: 'Die Domain ist für Anmeldung und Auslieferung der Website freigegeben, sobald der DNS-Eintrag auf den Website-Host zeigt.' },
      ],
      es: [
        { question: '¿Cuándo debo verificar un dominio personalizado?', answer: 'Después de guardar el dominio en el sitio y añadir el registro TXT DNS o la URL de verificación devueltos.' },
        { question: '¿Qué ocurre tras la verificación?', answer: 'El dominio queda autorizado para iniciar sesión y servir el sitio cuando el DNS apunta al host del sitio.' },
      ],
      fr: [
        { question: 'Quand faut-il vérifier un domaine personnalisé ?', answer: 'Après avoir enregistré le domaine sur le site et ajouté l’enregistrement TXT DNS ou l’URL de vérification fournis.' },
        { question: 'Que se passe-t-il après la vérification ?', answer: 'Le domaine est accepté pour la connexion et la diffusion du site dès que le DNS pointe vers l’hôte du site.' },
      ],
      it: [
        { question: 'Quando verificare un dominio personalizzato?', answer: 'Dopo aver salvato il dominio sul sito e aggiunto il record TXT DNS o l’URL di verifica restituiti.' },
        { question: 'Cosa succede dopo la verifica?', answer: 'Il dominio diventa autorizzato per l’accesso e la distribuzione del sito quando il DNS punta all’host del sito.' },
      ],
      ro: [
        { question: 'Când ar trebui să verific un domeniu personalizat?', answer: 'După ce salvezi domeniul pe site și adaugi înregistrarea TXT DNS sau URL-ul de verificare primite.' },
        { question: 'Ce se întâmplă după verificare?', answer: 'Domeniul devine acceptat pentru autentificare și livrarea site-ului după ce DNS-ul indică găzduirea site-ului.' },
      ],
    },
  },
  'site-delete': {
    keywords: {
      en: ['delete site', 'remove website', 'delete website record', 'remove site monitoring', 'site cleanup'],
      de: ['Website löschen', 'Website entfernen', 'Website-Eintrag löschen', 'Website-Monitoring entfernen', 'Website aufräumen'],
    },
    useCases: {
      en: ['Remove a website you no longer manage', 'Delete a test or duplicate site entry', 'Stop reporting and uptime monitoring for a site'],
      de: ['Eine Website entfernen, die du nicht mehr betreust', 'Einen Test- oder doppelten Website-Eintrag löschen', 'Reporting und Uptime-Monitoring für eine Website beenden'],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'Can I undo deleting a site?', answer: 'No. Deleting a site is permanent and also removes its settings and uptime history.' },
        { question: 'How do I delete the right site?', answer: 'List your sites first, choose the matching entry, then delete it.' },
      ],
      de: [
        { question: 'Kann ich das Löschen einer Website rückgängig machen?', answer: 'Nein. Das Löschen ist dauerhaft und entfernt auch Einstellungen und Uptime-Verlauf.' },
        { question: 'Wie lösche ich die richtige Website?', answer: 'Liste zuerst deine Websites auf, wähle den passenden Eintrag und lösche ihn dann.' },
      ],
    },
  },
  'site-transfer': {
    keywords: {
      en: ['transfer site', 'move website', 'change site team', 'hand over website'],
      de: ['Website übertragen', 'Website verschieben', 'Website-Team wechseln', 'Website übergeben'],
    },
    useCases: {
      en: ['Move a client site to the team that manages it', 'Hand a site over to another team you manage', 'Reorganize sites between teams'],
      de: ['Eine Kundenwebsite in das Team verschieben, das sie betreut', 'Eine Website an ein anderes Team übergeben, das du verwaltest', 'Websites zwischen Teams neu organisieren'],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'What happens to the custom domain?', answer: 'Verification is reset and re-run under the target team; the domain stays on the site.' },
        { question: 'Why can the transfer fail?', answer: 'The site slug or brand slug may already be used on the target team, or you may lack site-manage permission there.' },
      ],
      de: [
        { question: 'Was passiert mit der eigenen Domain?', answer: 'Die Verifizierung wird zurückgesetzt und im Zielteam erneut ausgeführt; die Domain bleibt bei der Website.' },
        { question: 'Warum kann die Übertragung fehlschlagen?', answer: 'Der Website- oder Brand-Slug wird im Zielteam bereits verwendet, oder dir fehlt dort die Berechtigung zur Website-Verwaltung.' },
      ],
    },
  },
  'metrics-query': {
    keywords: { en: ['metrics', 'Cloudflare analytics', 'Google Search Console', 'page views', 'search clicks', 'reporting'], de: ['Metriken', 'Cloudflare Analytics', 'Google Search Console', 'Seitenaufrufe', 'Suchklicks', 'Reporting'] },
    useCases: { en: ['Collect source-backed facts for a client update', 'Compare Cloudflare traffic or Search Console clicks/impressions for a period'], de: ['Quellenbasierte Fakten für ein Kunden-Update sammeln', 'Cloudflare-Traffic oder Search-Console-Klicks/Impressionen für einen Zeitraum vergleichen'] },
    category: 'analytics',
    faq: { en: [{ question: 'Does this estimate visitors?', answer: 'No. For Cloudflare it reports unique visitors and page views from analytics. For Google Search Console it reports search clicks and impressions — not site analytics visitors.' }], de: [{ question: 'Schätzt dies Besucher?', answer: 'Nein. Bei Cloudflare liefert es Unique Visitors und Seitenaufrufe aus Analytics. Bei Google Search Console liefert es Suchklicks und Impressionen — keine Website-Analytics-Besucher.' }] },
  },
  'content-get': {
    keywords: { en: ['view website content', 'JoAi content record', 'website content version'], de: ['Website-Inhalt ansehen', 'JoAi Inhaltsbereich', 'Website Inhaltsversion'] },
    useCases: { en: ['Check a content record before editing it', 'Find the current version for a safe update', 'Inspect editable fields for a website section'], de: ['Einen Inhaltsbereich vor der Bearbeitung prüfen', 'Die aktuelle Version für eine sichere Änderung abrufen', 'Bearbeitbare Felder eines Website-Bereichs ansehen'] },
    category: 'productivity',
    faq: { en: [{ question: 'How do I check a website section before editing it?', answer: 'Open the content record to review its editable fields and current version.' }, { question: 'Why do I need the current version?', answer: 'It prevents an edit from overwriting another recent change.' }], de: [{ question: 'Wie prüfe ich einen Website-Bereich vor der Bearbeitung?', answer: 'Öffne den Inhaltsbereich, um bearbeitbare Felder und die aktuelle Version zu prüfen.' }, { question: 'Warum brauche ich die aktuelle Version?', answer: 'Sie verhindert, dass eine Änderung eine andere aktuelle Bearbeitung überschreibt.' }] },
  },
  'content-preview': {
    keywords: { en: ['preview website draft', 'review website content', 'JoAi content preview'], de: ['Website Entwurf prüfen', 'Website-Inhalt kontrollieren', 'JoAi Inhaltsvorschau'] },
    useCases: { en: ['Review a changed headline before publishing', 'Check draft image references before a site update', 'Show a client the current website-content draft'], de: ['Eine geänderte Überschrift vor der Veröffentlichung prüfen', 'Bildreferenzen vor einem Website-Update kontrollieren', 'Einen aktuellen Website-Inhaltsentwurf mit einem Kunden durchgehen'] },
    category: 'productivity',
    faq: { en: [{ question: 'Does previewing content change the live site?', answer: 'No. Preview only reads the draft; publication remains a separate action.' }, { question: 'Can I preview changed images and text?', answer: 'Yes. The draft includes every changed field in the current version.' }], de: [{ question: 'Ändert die Vorschau die Live-Website?', answer: 'Nein. Die Vorschau liest nur den Entwurf; die Veröffentlichung bleibt eine eigene Aktion.' }, { question: 'Kann ich geänderte Bilder und Texte prüfen?', answer: 'Ja. Der Entwurf enthält alle geänderten Felder der aktuellen Version.' }] },
  },
  'content-create': {
    keywords: { en: ['JoAi website content', 'create editable website page', 'versioned website content'], de: ['JoAi Website-Inhalt', 'bearbeitbare Website-Seite anlegen', 'versionierter Website-Inhalt'] },
    useCases: { en: ['Set up editable content for a new client website', 'Define text and image fields for a landing page', 'Create a reusable content section for several pages'], de: ['Bearbeitbare Inhalte für eine neue Kundenwebsite einrichten', 'Text- und Bildfelder für eine Landingpage definieren', 'Einen wiederverwendbaren Inhaltsbereich für mehrere Seiten anlegen'] },
    category: 'developer',
    faq: { en: [{ question: 'How do I make a website section editable?', answer: 'Create a website content record and define its text, image, and structured fields once.' }, { question: 'Can content be edited without changing the website code?', answer: 'Yes. The website reads the published content record while edits are safely prepared as drafts.' }], de: [{ question: 'Wie mache ich einen Website-Bereich bearbeitbar?', answer: 'Lege einen Website-Inhalt an und definiere einmalig seine Text-, Bild- und strukturierten Felder.' }, { question: 'Kann man Inhalte ohne Änderungen am Website-Code bearbeiten?', answer: 'Ja. Die Website liest den veröffentlichten Inhalt, während Änderungen sicher als Entwurf vorbereitet werden.' }] },
  },
  'content-list': {
    keywords: { en: ['list website content', 'JoAi content pages', 'editable website sections'], de: ['Website-Inhalte anzeigen', 'JoAi Inhaltsseiten', 'bearbeitbare Website-Bereiche'] },
    useCases: { en: ['Find a homepage section before editing it', 'Review all editable content for a client site', 'Locate a content ID for publishing or restoring'], de: ['Einen Startseitenbereich vor der Bearbeitung finden', 'Alle bearbeitbaren Inhalte einer Kundenwebsite prüfen', 'Eine Inhalts-ID zum Veröffentlichen oder Wiederherstellen finden'] },
    category: 'productivity',
    faq: { en: [{ question: 'How do I find an editable website page?', answer: 'List the team’s website content and select it by its name or slug.' }, { question: 'Can I see all editable sections for a site?', answer: 'Yes. The list shows the content records available to the current team.' }], de: [{ question: 'Wie finde ich eine bearbeitbare Website-Seite?', answer: 'Zeige die Website-Inhalte des Teams an und wähle sie anhand von Name oder Slug aus.' }, { question: 'Kann ich alle bearbeitbaren Bereiche einer Seite sehen?', answer: 'Ja. Die Liste zeigt die Inhaltsbereiche, die dem aktuellen Team zur Verfügung stehen.' }] },
  },
  'content-update': {
    keywords: { en: ['edit website text', 'update website images', 'JoAi content draft'], de: ['Website-Text bearbeiten', 'Website-Bilder aktualisieren', 'JoAi Inhaltsentwurf'] },
    useCases: { en: ['Change a homepage headline without code', 'Prepare new client images as a draft', 'Save and publish an explicitly approved content change in one action'], de: ['Eine Startseitenüberschrift ohne Code ändern', 'Neue Kundenbilder als Entwurf vorbereiten', 'Eine ausdrücklich freigegebene Inhaltsänderung in einer Aktion speichern und veröffentlichen'] },
    category: 'productivity',
    faq: { en: [{ question: 'Does editing website content change the live site immediately?', answer: 'No. Edits create a draft unless the approved action explicitly includes publishing.' }, { question: 'Can I publish an approved update without a second action?', answer: 'Yes. Set publish to true when the reviewed change should go live immediately.' }, { question: 'Can I change images as well as text?', answer: 'Yes, when the content definition includes image or media fields.' }], de: [{ question: 'Ändert das Bearbeiten von Website-Inhalten sofort die Live-Seite?', answer: 'Nein. Änderungen erstellen einen Entwurf, außer die freigegebene Aktion enthält ausdrücklich die Veröffentlichung.' }, { question: 'Kann ich eine freigegebene Änderung ohne zweite Aktion veröffentlichen?', answer: 'Ja. Setze publish auf true, wenn die geprüfte Änderung sofort live gehen soll.' }, { question: 'Kann ich neben Texten auch Bilder ändern?', answer: 'Ja, wenn die Inhaltsdefinition Bild- oder Medienfelder enthält.' }] },
  },
  'content-publish': {
    keywords: { en: ['publish website changes', 'JoAi publish content', 'make website draft live'], de: ['Website-Änderungen veröffentlichen', 'JoAi Inhalt veröffentlichen', 'Website-Entwurf live schalten'] },
    useCases: { en: ['Make a reviewed homepage update live', 'Publish approved images and copy', 'Release a prepared client website change'], de: ['Eine geprüfte Startseitenänderung live schalten', 'Freigegebene Bilder und Texte veröffentlichen', 'Eine vorbereitete Kundenwebsite-Änderung freigeben'] },
    category: 'productivity',
    faq: { en: [{ question: 'When should I publish website content?', answer: 'Publish only after the change has been reviewed and the user explicitly approves it.' }, { question: 'Can I recover the old content after publishing?', answer: 'Yes. Earlier versions are kept and can be restored as a new draft.' }], de: [{ question: 'Wann soll ich Website-Inhalte veröffentlichen?', answer: 'Veröffentliche erst, nachdem die Änderung geprüft wurde und eine ausdrückliche Freigabe vorliegt.' }, { question: 'Kann ich alte Inhalte nach der Veröffentlichung wiederherstellen?', answer: 'Ja. Frühere Versionen bleiben erhalten und können als neuer Entwurf wiederhergestellt werden.' }] },
  },
  'content-restore': {
    keywords: { en: ['restore website content', 'undo website update', 'website content version history'], de: ['Website-Inhalt wiederherstellen', 'Website-Änderung rückgängig machen', 'Website Inhaltsverlauf'] },
    useCases: { en: ['Undo a published homepage change', 'Recover previous wording after feedback', 'Prepare a safe rollback for review'], de: ['Eine veröffentlichte Startseitenänderung rückgängig machen', 'Frühere Texte nach Feedback wiederherstellen', 'Ein sicheres Rollback zur Prüfung vorbereiten'] },
    category: 'security',
    faq: { en: [{ question: 'Can I undo a published website change?', answer: 'Yes. Restore the earlier version, review the resulting draft, then publish it when approved.' }, { question: 'Does restoring erase the content history?', answer: 'No. Restoration creates a new draft and retains the full version history.' }], de: [{ question: 'Kann ich eine veröffentlichte Website-Änderung rückgängig machen?', answer: 'Ja. Stelle die frühere Version wieder her, prüfe den neuen Entwurf und veröffentliche ihn nach Freigabe.' }, { question: 'Löscht die Wiederherstellung den Inhaltsverlauf?', answer: 'Nein. Die Wiederherstellung erstellt einen neuen Entwurf und behält den vollständigen Versionsverlauf.' }] },
  },
  'content-versions': {
    keywords: { en: ['website content history', 'JoAi content versions', 'website change audit'], de: ['Website Inhaltsverlauf', 'JoAi Inhaltsversionen', 'Website Änderungsverlauf'] },
    useCases: { en: ['Review a content change before publishing', 'Find an earlier version to restore', 'Audit who changed a website section and when'], de: ['Eine Inhaltsänderung vor der Veröffentlichung prüfen', 'Eine frühere Version zur Wiederherstellung finden', 'Prüfen, wann ein Website-Bereich geändert wurde'] },
    category: 'analytics',
    faq: { en: [{ question: 'Can I see earlier versions of website content?', answer: 'Yes. The history shows drafts and published versions for the selected content record.' }, { question: 'How do I choose a version to restore?', answer: 'Review the version history, then use the returned version ID in the restore website content action.' }], de: [{ question: 'Kann ich frühere Versionen von Website-Inhalten sehen?', answer: 'Ja. Der Verlauf zeigt Entwürfe und veröffentlichte Versionen des ausgewählten Inhalts.' }, { question: 'Wie wähle ich eine Version zur Wiederherstellung aus?', answer: 'Prüfe den Versionsverlauf und verwende dann die zurückgegebene Versions-ID in der Aktion zum Wiederherstellen.' }] },
  },
  'agent-list': {
    keywords: {
      en: ['list agents', 'view agents', 'workspace agents', 'team agents', 'agent MCP endpoints'],
      de: ['Agenten anzeigen', 'Agenten auflisten', 'Workspace-Agenten', 'Team-Agenten', 'Agenten-Endpunkte'],
    },
    useCases: {
      en: [
        'See all agents in your workspace with their status and IDs',
        'Discover the MCP server URL for a specific agent',
        'Find an agent UUID to use in other actions',
      ],
      de: [
        'Alle Agenten im Workspace mit Status und IDs anzeigen',
        'Die MCP-Server-URL eines bestimmten Agenten finden',
        'Eine Agenten-UUID für andere Aktionen abrufen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'How do I see all the agents in my workspace?', answer: 'Run the list agents action to see every agent with its ID, status, and MCP endpoint.' },
        { question: 'How do I find an agent\u2019s MCP server URL?', answer: 'Open the list agents action and copy the MCP endpoint shown next to the agent.' },
      ],
      de: [
        { question: 'Wie sehe ich alle Agenten in meinem Workspace?', answer: 'Nutze die Aktion \u201eAgenten anzeigen\u201c, um jeden Agenten mit ID, Status und MCP-Endpunkt zu sehen.' },
        { question: 'Wie finde ich die MCP-Server-URL eines Agenten?', answer: 'Öffne \u201eAgenten anzeigen\u201c und kopiere den MCP-Endpunkt neben dem Agenten.' },
      ],
    },
  },
  'agent-team-access-grant': {
    keywords: {
      en: ['agent team access', 'grant team access', 'agent across teams', 'multi-team agent', 'team permissions'],
      de: ['Agent Team-Zugriff', 'Team-Zugriff erteilen', 'Agent für mehrere Teams', 'Multi-Team-Agent', 'Team-Berechtigungen'],
    },
    useCases: {
      en: [
        'Let an agent request access to a client team you already belong to',
        'Work with contacts, bookings, and orders across multiple teams',
        'Grant the least-privilege role the agent needs for a second team',
      ],
      de: [
        'Einen Agenten Zugriff auf ein Kundenteam anfragen lassen, in dem du bereits bist',
        'Mit Kontakten, Buchungen und Bestellungen in mehreren Teams arbeiten',
        'Dem Agenten die minimal nötige Rolle für ein weiteres Team geben',
      ],
    },
    category: 'security',
    faq: {
      en: [
        { question: 'Can an agent access another team without approval?', answer: 'No. Team access always needs an explicit approval, even when the agent runs in auto mode.' },
        { question: 'Which teams can an agent request access to?', answer: 'Only teams where the owner can manage member roles (owner or admin). Access to unrelated teams is rejected.' },
      ],
      de: [
        { question: 'Kann ein Agent ohne Freigabe auf ein anderes Team zugreifen?', answer: 'Nein. Team-Zugriff erfordert immer eine ausdrückliche Freigabe, auch im Auto-Modus.' },
        { question: 'Auf welche Teams kann ein Agent Zugriff anfragen?', answer: 'Nur auf Teams, in denen der Eigentümer Mitgliederrollen verwalten kann (Owner oder Admin). Zugriff auf fremde Teams wird abgelehnt.' },
      ],
    },
  },
  'team-create': {
    keywords: {
      en: ['create team', 'business onboarding', 'team profile', 'public directory listing', 'workspace setup'],
      de: ['Team erstellen', 'Betrieb onboarden', 'Teamprofil', 'öffentlicher Verzeichniseintrag', 'Workspace einrichten'],
    },
    useCases: {
      en: [
        'Create a public business profile for a local directory',
        'Set up a new workspace with contact details and tags',
        'Onboard an organization so connected apps can display it',
        'Prepare a team profile before adding services, products, media, or updates',
      ],
      de: [
        'Ein öffentliches Betriebsprofil für ein lokales Verzeichnis erstellen',
        'Einen neuen Workspace mit Kontaktinfos und Tags einrichten',
        'Eine Organisation onboarden, damit verbundene Apps sie anzeigen können',
        'Ein Teamprofil vorbereiten, bevor Services, Produkte, Medien oder Updates ergänzt werden',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'Can I create a public business team with tags?',
          answer: 'Yes. Provide the team name, visibility, tags, and profile details, and the created team can be used by connected apps and directories.',
        },
        {
          question: 'Can this action add contact details to a team?',
          answer: 'Yes. It supports website, phone, email, address, location, and optional settings for the team profile.',
        },
      ],
      de: [
        {
          question: 'Kann ich ein öffentliches Betriebs-Team mit Tags erstellen?',
          answer: 'Ja. Gib Name, Sichtbarkeit, Tags und Profildaten an, damit verbundene Apps und Verzeichnisse das Team nutzen können.',
        },
        {
          question: 'Kann diese Aktion Kontaktinfos zum Team hinzufügen?',
          answer: 'Ja. Website, Telefon, E-Mail, Adresse, Standort und optionale Einstellungen können direkt im Teamprofil hinterlegt werden.',
        },
      ],
    },
  },
  'team-update': {
    keywords: {
      en: ['update team', 'edit team profile', 'modify business listing', 'change team details'],
      de: ['Team aktualisieren', 'Teamprofil bearbeiten', 'Betriebseintrag ändern', 'Teamdetails anpassen'],
    },
    useCases: {
      en: [
        'Update a business name, description, or contact details in a portal directory',
        'Change team visibility or category without recreating the team',
        'Add or replace tags to recategorize a team for portal listings',
      ],
      de: [
        'Den Namen, die Beschreibung oder Kontaktdaten eines Betriebs in einem Portalverzeichnis aktualisieren',
        'Die Sichtbarkeit oder Kategorie eines Teams ändern, ohne es neu zu erstellen',
        'Tags hinzufügen oder ersetzen, um ein Team für Portal-Einträge neu zu kategorisieren',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'Can I update just one field without affecting others?',
          answer: 'Yes. Only the fields you provide will be changed; all other team profile fields stay as they are.',
        },
        {
          question: 'Can I change the team slug?',
          answer: 'No, the slug is used as the stable URL identifier and cannot be changed after creation.',
        },
      ],
      de: [
        {
          question: 'Kann ich nur ein Feld aktualisieren, ohne andere zu beeinflussen?',
          answer: 'Ja. Nur die von dir angegebenen Felder werden geändert; alle anderen Teamprofilfelder bleiben unverändert.',
        },
        {
          question: 'Kann ich das Team-Slug ändern?',
          answer: 'Nein, das Slug dient als stabiler URL-Identifikator und kann nach der Erstellung nicht geändert werden.',
        },
      ],
    },
  },
  'team-meta-set': {
    keywords: {
      en: ['team metadata', 'save setting', 'team configuration', 'whatsapp number', 'social profile', 'loyalty link'],
      de: ['Team-Metadaten', 'Einstellung speichern', 'Team-Konfiguration', 'WhatsApp-Nummer', 'Social-Media-Profil', 'Treueprogramm-Link'],
    },
    useCases: {
      en: [
        'Set a WhatsApp number for a business so customers can message directly',
        'Add social profile links to a public business listing',
        'Choose whether prices should be displayed publicly',
        'Store a loyalty program link for customer rewards on a team profile',
      ],
      de: [
        'Eine WhatsApp-Nummer für einen Betrieb hinterlegen, damit Kunden direkt schreiben können',
        'Social-Media-Profile zu einem öffentlichen Betriebseintrag hinzufügen',
        'Festlegen, ob Preise öffentlich angezeigt werden',
        'Einen Treueprogramm-Link für Kundenbelohnungen im Teamprofil hinterlegen',
      ],
    },
    category: 'productivity',
  },
  'team-get': {
    keywords: {
      en: ['get team', 'team profile', 'view team', 'team branding', 'invoice settings'],
      de: ['Team abrufen', 'Teamprofil', 'Team anzeigen', 'Team-Branding', 'Rechnungseinstellungen'],
    },
    useCases: {
      en: [
        'Review a team profile and its branding before editing it',
        'Check current invoice details before a billing change',
        'Look up the public details of a team by slug',
      ],
      de: [
        'Profil und Branding eines Teams vor der Bearbeitung prüfen',
        'Aktuelle Rechnungsdaten vor einer Abrechnungsänderung prüfen',
        'Öffentliche Angaben eines Teams anhand des Slugs nachschlagen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'How do I check a team’s current branding?', answer: 'Load the team by slug to see its current branding and invoice settings.' },
        { question: 'Do I need the team slug to view a profile?', answer: 'Yes, the team slug identifies which profile to load.' },
      ],
      de: [
        { question: 'Wie prüfe ich das aktuelle Branding eines Teams?', answer: 'Lade das Team anhand des Slugs, um Branding und Rechnungseinstellungen zu sehen.' },
        { question: 'Brauche ich das Team-Slug, um ein Profil zu sehen?', answer: 'Ja, das Team-Slug bestimmt, welches Profil geladen wird.' },
      ],
    },
  },
  'desk-upload': {
    keywords: {
      en: ['upload file', 'add to desk', 'pin document', 'attach pdf', 'share file with agent'],
      de: ['Datei hochladen', 'zum Schreibtisch hinzufügen', 'Dokument anheften', 'PDF anhängen', 'Datei mit Agent teilen'],
    },
    useCases: {
      en: [
        'Upload a contract PDF before requesting signatures',
        'Share an image with your agent so it can use it in the next action',
        'Pin a document to the desk so it stays available across messages',
      ],
      de: [
        'Einen Vertrag hochladen, bevor du eine Signaturanfrage sendest',
        'Ein Bild mit deinem Agenten teilen, damit er es in der nächsten Aktion verwenden kann',
        'Ein Dokument am Schreibtisch anheften, damit es in allen Nachrichten verfügbar bleibt',
      ],
    },
    category: 'productivity',
  },
  'meeting-start': {
    keywords: {
      en: ['AI meeting recorder', 'meeting transcription', 'automated meeting notes', 'voice recording AI', 'meeting summary'],
      de: ['KI Meeting Aufnahme', 'Meeting Transkription', 'automatische Meetingnotizen', 'KI Sprachaufnahme', 'Meeting Zusammenfassung'],
    },
    useCases: {
      en: [
        'Record team standup meetings with automatic transcription',
        'Generate meeting summaries and action items automatically',
        'Capture client calls and create follow-up notes',
        'Document brainstorming sessions without manual note-taking',
      ],
      de: [
        'Team-Standups mit automatischer Transkription aufzeichnen',
        'Meeting-Zusammenfassungen und Aufgaben automatisch erstellen',
        'Kundengespräche aufnehmen und Follow-up-Notizen erstellen',
        'Brainstorming-Sitzungen ohne manuelles Mitschreiben dokumentieren',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How does the AI meeting recorder work?',
          answer:
            'Simply start a meeting with your AI agent. It automatically records and transcribes the conversation in real-time, generating notes and summaries you can review afterwards.',
        },
        {
          question: 'What languages are supported for transcription?',
          answer:
            'The meeting transcription supports multiple languages including English and German, with automatic language detection.',
        },
        {
          question: 'Is the meeting recording stored securely?',
          answer:
            'Yes, all meeting recordings and transcriptions are securely stored and only accessible to you and your team.',
        },
      ],
      de: [
        {
          question: 'Wie funktioniert die KI-Meeting-Aufnahme?',
          answer:
            'Starte einfach ein Meeting mit deinem KI-Agenten. Er nimmt das Gespräch automatisch auf und transkribiert es in Echtzeit.',
        },
        {
          question: 'Welche Sprachen werden für die Transkription unterstützt?',
          answer:
            'Die Meeting-Transkription unterstützt mehrere Sprachen, darunter Englisch und Deutsch, mit automatischer Spracherkennung.',
        },
        {
          question: 'Wird die Meeting-Aufnahme sicher gespeichert?',
          answer:
            'Ja, alle Meeting-Aufnahmen und Transkriptionen werden sicher gespeichert und sind nur für dich und dein Team zugänglich.',
        },
      ],
    },
  },
  'memory-create': {
    keywords: {
      en: ['AI memory', 'agent knowledge base', 'save information AI', 'persistent AI context'],
      de: ['KI Gedächtnis', 'Agenten Wissensbasis', 'Informationen speichern KI', 'persistenter KI-Kontext'],
    },
    useCases: {
      en: [
        'Save project-specific context for your AI agent to remember',
        'Store personal preferences and working style instructions',
        'Build a knowledge base of recurring tasks and workflows',
        'Persist important decisions and background information across chats',
      ],
      de: [
        'Projektspezifischen Kontext für deinen KI-Agenten speichern',
        'Persönliche Präferenzen und Arbeitsstil-Anweisungen hinterlegen',
        'Eine Wissensbasis für wiederkehrende Aufgaben und Workflows aufbauen',
        'Wichtige Entscheidungen und Hintergrundinformationen über Chats hinweg bewahren',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'What is an AI agent memory?',
          answer:
            'An AI agent memory is a piece of information saved to your agent\'s knowledge base, allowing it to remember context across conversations.',
        },
      ],
      de: [
        {
          question: 'Was ist ein KI-Agenten-Gedächtnis?',
          answer:
            'Ein KI-Agenten-Gedächtnis ist eine Information, die in der Wissensbasis deines Agenten gespeichert wird, sodass er sich über Gespräche hinweg an den Kontext erinnern kann.',
        },
      ],
    },
  },
  'room-list': {
    keywords: {
      en: ['list rooms', 'chat rooms', 'team inbox', 'channels', 'conversations'],
      de: ['Räume anzeigen', 'Chat-Räume', 'Team-Postfach', 'Kanäle', 'Unterhaltungen'],
    },
    useCases: {
      en: [
        'Get an overview of all chat rooms in a team',
        'Find the room of a specific contact before reading its messages',
        'Review recent conversations sorted by last activity',
      ],
      de: [
        'Einen Überblick über alle Chat-Räume eines Teams bekommen',
        'Den Raum eines bestimmten Kontakts finden, bevor seine Nachrichten gelesen werden',
        'Aktuelle Unterhaltungen nach letzter Aktivität sortiert durchsehen',
      ],
    },
    category: 'communication',
    faq: {
      en: [
        {
          question: 'How do I list all chats of my team?',
          answer: 'Run the list rooms action; it returns the rooms of the team, most recently active first.',
        },
        {
          question: 'Can I list rooms of another team?',
          answer: 'Yes, pass a team slug. The agent needs access to that team.',
        },
      ],
      de: [
        {
          question: 'Wie liste ich alle Chats meines Teams auf?',
          answer: 'Führe die Aktion „Räume anzeigen“ aus; sie liefert die Räume des Teams, zuletzt aktiv zuerst.',
        },
        {
          question: 'Kann ich Räume eines anderen Teams auflisten?',
          answer: 'Ja, gib einen Team-Slug an. Der Agent braucht Zugriff auf dieses Team.',
        },
      ],
    },
  },
  'room-create': {
    keywords: {
      en: ['create room', 'new chat room', 'channel room', 'activity log room', 'team room'],
      de: ['Raum erstellen', 'neuer Chat-Raum', 'Kanalraum', 'Aktivitätsprotokoll-Raum', 'Team-Raum'],
      es: ['crear sala', 'nueva sala de chat', 'sala de canal', 'sala de registro de actividad'],
      fr: ['créer un salon', 'nouveau salon de discussion', 'salon de canal', 'salon de journal d’activité'],
      it: ['crea stanza', 'nuova stanza di chat', 'stanza canale', 'stanza registro attività'],
      ro: ['creează cameră', 'cameră nouă de chat', 'cameră de canal', 'cameră jurnal de activitate'],
    },
    useCases: {
      en: [
        'Create an activity-log chat for an agent',
        'Add a dedicated channel room for a team',
        'Set up a private group conversation with a clear name',
      ],
      de: [
        'Einen Aktivitätsprotokoll-Chat für einen Agenten erstellen',
        'Einen eigenen Kanalraum für ein Team anlegen',
        'Eine private Gruppenunterhaltung mit klarem Namen einrichten',
      ],
      es: [
        'Crear un chat de registro de actividad para un agente',
        'Añadir una sala de canal dedicada para un equipo',
        'Configurar una conversación grupal privada con un nombre claro',
      ],
      fr: [
        'Créer un chat de journal d’activité pour un agent',
        'Ajouter un salon de canal dédié pour une équipe',
        'Configurer une conversation de groupe privée avec un nom clair',
      ],
      it: [
        'Creare una chat di registro attività per un agente',
        'Aggiungere una stanza di canale dedicata per un team',
        'Impostare una conversazione di gruppo privata con un nome chiaro',
      ],
      ro: [
        'Creează un chat de jurnal de activitate pentru un agent',
        'Adaugă o cameră dedicată de canal pentru o echipă',
        'Configurează o conversație privată de grup cu un nume clar',
      ],
    },
    category: 'communication',
    faq: {
      en: [
        {
          question: 'How do I create a new chat room for my team?',
          answer: 'Run the create room action with a name; the room is created for the current agent and team.',
        },
        {
          question: 'Can I create a room for another agent or team?',
          answer: 'Yes. Pass the agent UUID and a team slug the agent can access.',
        },
      ],
      de: [
        {
          question: 'Wie erstelle ich einen neuen Chat-Raum für mein Team?',
          answer: 'Führe die Aktion „Raum erstellen“ mit einem Namen aus; der Raum wird für den aktuellen Agenten und das aktuelle Team angelegt.',
        },
        {
          question: 'Kann ich einen Raum für einen anderen Agenten oder ein anderes Team erstellen?',
          answer: 'Ja. Gib die Agent-UUID und einen Team-Slug an, auf den der Agent Zugriff hat.',
        },
      ],
      es: [
        {
          question: '¿Cómo creo una nueva sala de chat para mi equipo?',
          answer: 'Ejecuta la acción crear sala con un nombre; la sala se crea para el agente y el equipo actuales.',
        },
        {
          question: '¿Puedo crear una sala para otro agente o equipo?',
          answer: 'Sí. Indica el UUID del agente y un slug de equipo al que el agente tenga acceso.',
        },
      ],
      fr: [
        {
          question: 'Comment créer un nouveau salon de discussion pour mon équipe ?',
          answer: 'Lance l’action créer un salon avec un nom ; le salon est créé pour l’agent et l’équipe actuels.',
        },
        {
          question: 'Puis-je créer un salon pour un autre agent ou une autre équipe ?',
          answer: 'Oui. Indique l’UUID de l’agent et un slug d’équipe auquel l’agent a accès.',
        },
      ],
      it: [
        {
          question: 'Come creo una nuova stanza di chat per il mio team?',
          answer: 'Esegui l’azione crea stanza con un nome; la stanza viene creata per l’agente e il team attuali.',
        },
        {
          question: 'Posso creare una stanza per un altro agente o team?',
          answer: 'Sì. Indica l’UUID dell’agente e uno slug di team a cui l’agente ha accesso.',
        },
      ],
      ro: [
        {
          question: 'Cum creez o cameră nouă de chat pentru echipa mea?',
          answer: 'Rulează acțiunea creează cameră cu un nume; camera este creată pentru agentul și echipa curentă.',
        },
        {
          question: 'Pot crea o cameră pentru alt agent sau altă echipă?',
          answer: 'Da. Indică UUID-ul agentului și un slug de echipă la care agentul are acces.',
        },
      ],
    },
  },
  'message-send': {
    keywords: {
      en: ['send message', 'deliver message', 'room message', 'post message', 'channel message'],
      de: ['Nachricht senden', 'Nachricht übermitteln', 'Raum-Nachricht', 'Nachricht posten', 'Kanal-Nachricht'],
    },
    useCases: {
      en: [
        'Send a pre-written message to a specific room or channel',
        'Deliver output from another warp to a destination',
        'Forward generated alerts or notifications to a social channel',
      ],
      de: [
        'Eine vorbereitete Nachricht an einen bestimmten Raum oder Kanal senden',
        'Ausgabe eines anderen Warps an ein Ziel übermitteln',
        'Generierte Warnungen oder Benachrichtigungen an einen sozialen Kanal weiterleiten',
      ],
    },
    category: 'communication',
  },
  'message-generated-send': {
    keywords: {
      en: ['generate message', 'send AI message', 'automated notification', 'recurring reminder', 'agent message'],
      de: ['Nachricht generieren', 'KI Nachricht senden', 'automatische Benachrichtigung', 'wiederkehrende Erinnerung', 'Agent Nachricht'],
    },
    useCases: {
      en: [
        'Generate and send a daily status update to a Telegram room',
        'Create a reminder in the agent voice and deliver it to Slack',
        'Turn a monitoring result into a readable alert for a chat room',
      ],
      de: [
        'Ein tägliches Status-Update generieren und an einen Telegram-Raum senden',
        'Eine Erinnerung im Stil des Agenten erstellen und an Slack senden',
        'Ein Monitoring-Ergebnis in eine verständliche Warnung für einen Chat-Raum umwandeln',
      ],
    },
    category: 'communication',
    faq: {
      en: [
        {
          question: 'Can the agent write and send a message automatically?',
          answer: 'Yes. Provide an instruction and a destination, and the agent generates the message before delivering it to the selected room or channel.',
        },
        {
          question: 'Which destinations are supported?',
          answer: 'Messages can be sent to supported JoAi destinations such as Telegram, Slack, and rooms connected to the agent.',
        },
      ],
      de: [
        {
          question: 'Kann der Agent automatisch eine Nachricht schreiben und senden?',
          answer: 'Ja. Gib eine Anweisung und ein Ziel an, dann generiert der Agent die Nachricht und sendet sie an den gewählten Raum oder Kanal.',
        },
        {
          question: 'Welche Ziele werden unterstützt?',
          answer: 'Nachrichten können an unterstützte JoAi-Ziele wie Telegram, Slack und mit dem Agenten verbundene Räume gesendet werden.',
        },
      ],
    },
  },
  'document-create': {
    keywords: {
      en: ['save document', 'agent knowledge', 'store template', 'create document', 'add reference material'],
      de: ['Dokument speichern', 'Agentenwissen', 'Template erstellen', 'Dokument anlegen', 'Referenzmaterial hinzufügen'],
    },
    useCases: {
      en: [
        'Save an article or note to the agent knowledge base',
        'Store a reusable message template with structured metadata',
        'Add guidelines or reference material the agent should know about',
      ],
      de: [
        'Einen Artikel oder eine Notiz in der Wissensbasis speichern',
        'Ein wiederverwendbares Nachrichten-Template mit Metadaten anlegen',
        'Richtlinien oder Referenzmaterial hinterlegen, das der Agent kennen soll',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'What types of documents can I save?',
          answer:
            'You can save text documents, templates, PDFs, HTML, and Markdown. Templates can include metadata such as a slug, channel, and step number for reusable workflows.',
        },
        {
          question: 'What is a template document?',
          answer:
            'A template is a reusable message with variables like {{name}} and structured metadata such as a slug, channel, and step.',
        },
      ],
      de: [
        {
          question: 'Welche Dokumenttypen kann ich speichern?',
          answer:
            'Du kannst Textdokumente, Templates, PDFs, HTML und Markdown speichern. Templates können Metadaten wie Slug, Kanal und Schrittnummer für wiederverwendbare Abläufe enthalten.',
        },
        {
          question: 'Was ist ein Template-Dokument?',
          answer:
            'Ein Template ist eine wiederverwendbare Nachricht mit Variablen wie {{name}} und strukturierten Metadaten wie Slug, Kanal und Schritt.',
        },
      ],
    },
  },
  'document-list': {
    keywords: {
      en: ['list documents', 'search documents', 'find template', 'browse knowledge base', 'show templates'],
      de: ['Dokumente auflisten', 'Dokumente suchen', 'Template finden', 'Wissensbasis durchsuchen', 'Templates anzeigen'],
    },
    useCases: {
      en: [
        'List all reusable message templates',
        'Search for a specific document by title',
        'Browse all stored knowledge base documents',
      ],
      de: [
        'Alle wiederverwendbaren Nachrichten-Templates auflisten',
        'Nach einem bestimmten Dokument im Titel suchen',
        'Alle gespeicherten Wissensbasis-Dokumente durchsuchen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'Can I filter documents by type?',
          answer:
            'Yes — use the type filter to list only templates, text documents, or any other supported type.',
        },
      ],
      de: [
        {
          question: 'Kann ich Dokumente nach Typ filtern?',
          answer:
            'Ja — nutze den Typ-Filter, um nur Templates, Textdokumente oder andere unterstützte Typen aufzulisten.',
        },
      ],
    },
  },
  'document-update': {
    keywords: {
      en: ['edit document', 'update template', 'change document content', 'modify knowledge base'],
      de: ['Dokument bearbeiten', 'Template aktualisieren', 'Dokumentinhalt ändern', 'Wissensbasis ändern'],
    },
    useCases: {
      en: [
        'Edit the content of an existing message template',
        'Update a document title or metadata',
        'Correct information stored in the knowledge base',
      ],
      de: [
        'Den Inhalt eines bestehenden Nachrichten-Templates bearbeiten',
        'Einen Dokumenttitel oder Metadaten aktualisieren',
        'Gespeicherte Informationen in der Wissensbasis korrigieren',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'Can I update only specific fields?',
          answer:
            'Yes — title, content, and metadata can each be updated independently. Omit any field to keep its current value.',
        },
      ],
      de: [
        {
          question: 'Kann ich nur bestimmte Felder aktualisieren?',
          answer:
            'Ja — Titel, Inhalt und Metadaten können unabhängig voneinander aktualisiert werden. Lass ein Feld weg, um den aktuellen Wert beizubehalten.',
        },
      ],
    },
  },
  'document-delete': {
    keywords: {
      en: ['delete document', 'remove template', 'delete from knowledge base', 'clean up documents'],
      de: ['Dokument löschen', 'Template entfernen', 'aus Wissensbasis löschen', 'Dokumente aufräumen'],
    },
    useCases: {
      en: [
        'Remove an outdated template from the knowledge base',
        'Delete a document that is no longer relevant',
        'Clean up test or duplicate documents',
      ],
      de: [
        'Ein veraltetes Template aus der Wissensbasis entfernen',
        'Ein nicht mehr relevantes Dokument löschen',
        'Test- oder Duplikat-Dokumente aufräumen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'Can I undo a document deletion?',
          answer:
            'No, deletion is permanent. Make sure you have the content backed up if you might need it again.',
        },
      ],
      de: [
        {
          question: 'Kann ich eine Dokumentlöschung rückgängig machen?',
          answer:
            'Nein, die Löschung ist dauerhaft. Sichere den Inhalt, falls du ihn noch benötigen könntest.',
        },
      ],
    },
  },
  'document-signing-get': {
    keywords: {
      en: ['document signing status', 'signature status', 'pending signatures', 'who signed'],
      de: ['Signaturstatus', 'Unterschriftsstatus', 'offene Unterschriften', 'wer hat unterschrieben'],
      es: ['estado de firma', 'estado de firmas', 'firmas pendientes', 'quién ha firmado'],
      fr: ['statut de signature', 'signatures en attente', 'qui a signé', 'état des signatures'],
      it: ['stato della firma', 'firme in attesa', 'chi ha firmato', 'stato firme'],
      ro: ['stare semnare', 'semnături în așteptare', 'cine a semnat', 'stare semnături'],
    },
    useCases: {
      en: ['Check whether a document is still awaiting signatures', 'See which signers have already signed and which are pending', 'Inspect the sealed PDF and source hash before sending reminders'],
      de: ['Prüfen, ob ein Dokument noch auf Unterschriften wartet', 'Sehen, welche Unterzeichnenden bereits signiert haben und welche noch offen sind', 'Versiegeltes PDF und Quell-Hash prüfen, bevor du Erinnerungen sendest'],
      es: ['Comprobar si un documento aún espera firmas', 'Ver qué firmantes ya firmaron y cuáles están pendientes', 'Revisar el PDF sellado y el hash original antes de enviar recordatorios'],
      fr: ['Vérifier si un document attend encore des signatures', 'Voir quels signataires ont signé et lesquels sont en attente', 'Consulter le PDF scellé et le hash source avant d’envoyer des rappels'],
      it: ['Controllare se un documento attende ancora firme', 'Vedere quali firmatari hanno già firmato e quali sono in attesa', 'Verificare il PDF sigillato e l’hash originale prima di inviare promemoria'],
      ro: ['Verifică dacă un document mai așteaptă semnături', 'Vezi ce semnatari au semnat deja și care sunt în așteptare', 'Inspectează PDF-ul sigilat și hash-ul sursă înainte de memento-uri'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'How do I know who still needs to sign?', answer: 'Run this action on the document to see each signer with their role and status.' }, { question: 'Does it show the sealed PDF?', answer: 'Yes, once every signer has signed it returns the sealed PDF media ID and source PDF hash.' }],
      de: [{ question: 'Wie sehe ich, wer noch unterschreiben muss?', answer: 'Führe diese Aktion für das Dokument aus, um alle Unterzeichnenden mit Rolle und Status zu sehen.' }, { question: 'Zeigt sie das versiegelte PDF?', answer: 'Ja, sobald alle unterschrieben haben, liefert sie die Medien-ID des versiegelten PDFs und den Quell-Hash.' }],
      es: [{ question: '¿Cómo sé quién todavía tiene que firmar?', answer: 'Ejecuta esta acción sobre el documento para ver cada firmante con su rol y estado.' }, { question: '¿Muestra el PDF sellado?', answer: 'Sí, cuando todos han firmado devuelve el ID del PDF sellado y el hash del PDF original.' }],
      fr: [{ question: 'Comment savoir qui doit encore signer ?', answer: 'Lancez cette action sur le document pour voir chaque signataire avec son rôle et son statut.' }, { question: 'Affiche-t-elle le PDF scellé ?', answer: 'Oui, une fois toutes les signatures réunies, elle renvoie l’ID du PDF scellé et le hash du PDF source.' }],
      it: [{ question: 'Come faccio a sapere chi deve ancora firmare?', answer: 'Esegui questa azione sul documento per vedere ogni firmatario con ruolo e stato.' }, { question: 'Mostra il PDF sigillato?', answer: 'Sì, quando tutti hanno firmato restituisce l’ID del PDF sigillato e l’hash del PDF originale.' }],
      ro: [{ question: 'Cum aflu cine mai trebuie să semneze?', answer: 'Rulează această acțiune pe document pentru a vedea fiecare semnatar cu rolul și starea sa.' }, { question: 'Arată PDF-ul sigilat?', answer: 'Da, după ce toți au semnat returnează ID-ul media al PDF-ului sigilat și hash-ul PDF-ului sursă.' }],
    },
  },
  'document-signing-source': {
    keywords: {
      en: ['attach signing pdf', 'source pdf', 'document signing pdf', 'lock pdf hash'],
      de: ['Signatur-PDF anhängen', 'Quell-PDF', 'PDF zum Signieren', 'PDF-Hash sichern'],
      es: ['adjuntar pdf de firma', 'pdf original', 'pdf para firmar', 'fijar hash del pdf'],
      fr: ['joindre pdf de signature', 'pdf source', 'pdf à signer', 'fixer hash pdf'],
      it: ['allega pdf firma', 'pdf originale', 'pdf da firmare', 'blocca hash pdf'],
      ro: ['atașează pdf semnare', 'pdf sursă', 'pdf de semnat', 'blochează hash pdf'],
    },
    useCases: {
      en: ['Attach an uploaded PDF to a document before sending it for signature', 'Replace the draft source PDF while the document is still a draft', 'Lock the source PDF hash that will be sealed after signing'],
      de: ['Ein hochgeladenes PDF vor dem Signieren an ein Dokument anhängen', 'Das Quell-PDF eines Entwurfs ersetzen, solange das Dokument noch ein Entwurf ist', 'Den Quell-Hash sichern, der nach dem Signieren versiegelt wird'],
      es: ['Adjuntar un PDF subido a un documento antes de enviarlo a firma', 'Sustituir el PDF de borrador mientras el documento siga siendo borrador', 'Fijar el hash del PDF original que se sellará tras la firma'],
      fr: ['Joindre un PDF téléversé à un document avant l’envoi pour signature', 'Remplacer le PDF source d’un brouillon tant que le document reste un brouillon', 'Fixer le hash du PDF source qui sera scellé après signature'],
      it: ['Allegare un PDF caricato a un documento prima dell’invio per la firma', 'Sostituire il PDF originale di una bozza finché il documento è una bozza', 'Fissare l’hash del PDF originale che verrà sigillato dopo la firma'],
      ro: ['Atașează un PDF încărcat la un document înainte de a-l trimite pentru semnare', 'Înlocuiește PDF-ul sursă al ciornei cât timp documentul este ciornă', 'Blochează hash-ul PDF-ului sursă care va fi sigilat după semnare'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'Which file can I attach?', answer: 'Any uploaded team media PDF; upload it first with the media upload action.' }, { question: 'Can I change the PDF after sending?', answer: 'No, the source can only be replaced while the document is still a draft.' }],
      de: [{ question: 'Welche Datei kann ich anhängen?', answer: 'Jede hochgeladene PDF aus dem Team-Medienarchiv; lade sie zuerst mit der Medien-Upload-Aktion hoch.' }, { question: 'Kann ich das PDF nach dem Senden ändern?', answer: 'Nein, die Quelle kann nur ersetzt werden, solange das Dokument noch ein Entwurf ist.' }],
      es: [{ question: '¿Qué archivo puedo adjuntar?', answer: 'Cualquier PDF subido a los medios del equipo; súbelo primero con la acción de subida de medios.' }, { question: '¿Puedo cambiar el PDF después de enviarlo?', answer: 'No, el origen solo se puede sustituir mientras el documento sigue siendo un borrador.' }],
      fr: [{ question: 'Quel fichier puis-je joindre ?', answer: 'Tout PDF téléversé dans les médias de l’équipe ; téléversez-le d’abord avec l’action de téléversement média.' }, { question: 'Puis-je changer le PDF après l’envoi ?', answer: 'Non, la source ne peut être remplacée que tant que le document est encore un brouillon.' }],
      it: [{ question: 'Quale file posso allegare?', answer: 'Qualsiasi PDF caricato nei media del team; caricalo prima con l’azione di caricamento media.' }, { question: 'Posso cambiare il PDF dopo l’invio?', answer: 'No, l’origine può essere sostituita solo finché il documento è una bozza.' }],
      ro: [{ question: 'Ce fișier pot atașa?', answer: 'Orice PDF încărcat în media echipei; încarcă-l mai întâi cu acțiunea de încărcare media.' }, { question: 'Pot schimba PDF-ul după trimitere?', answer: 'Nu, sursa poate fi înlocuită doar cât timp documentul este ciornă.' }],
    },
  },
  'document-signing-signer-add': {
    keywords: {
      en: ['add signer', 'document signer', 'internal signer', 'external signer'],
      de: ['Unterzeichnende hinzufügen', 'Signatar', 'interner Unterzeichner', 'externer Unterzeichner'],
      es: ['añadir firmante', 'firmante del documento', 'firmante interno', 'firmante externo'],
      fr: ['ajouter signataire', 'signataire du document', 'signataire interne', 'signataire externe'],
      it: ['aggiungi firmatario', 'firmatario documento', 'firmatario interno', 'firmatario esterno'],
      ro: ['adaugă semnatar', 'semnatar document', 'semnatar intern', 'semnatar extern'],
    },
    useCases: {
      en: ['Add a team member who signs inside JoAi via approval', 'Add a customer or partner who signs through a public email link', 'Set the signing order and certificate function for each signer'],
      de: ['Ein Teammitglied hinzufügen, das intern per Freigabe unterschreibt', 'Kundschaft oder Partner hinzufügen, die über einen öffentlichen Link unterschreiben', 'Reihenfolge und Funktion auf dem Signaturzertifikat festlegen'],
      es: ['Añadir a un miembro del equipo que firma dentro de JoAi con aprobación', 'Añadir a un cliente o socio que firma mediante un enlace público', 'Definir el orden de firma y el cargo en el certificado'],
      fr: ['Ajouter un membre de l’équipe qui signe dans JoAi avec validation', 'Ajouter un client ou partenaire qui signe via un lien public', 'Définir l’ordre de signature et la fonction sur le certificat'],
      it: ['Aggiungere un membro del team che firma dentro JoAi con approvazione', 'Aggiungere un cliente o partner che firma tramite link pubblico', 'Impostare l’ordine di firma e la funzione nel certificato'],
      ro: ['Adaugă un membru al echipei care semnează în JoAi prin aprobare', 'Adaugă un client sau partener care semnează prin link public', 'Setează ordinea de semnare și funcția din certificat'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'What is the difference between internal and external signers?', answer: 'Internal signers sign inside JoAi via approval; external signers get a public signing link and verify their email with a one-time code.' }, { question: 'Do I need to save the signer as a contact first?', answer: 'No, the signer is automatically linked to a team contact by email.' }],
      de: [{ question: 'Was ist der Unterschied zwischen internen und externen Unterzeichnenden?', answer: 'Interne signieren in JoAi per Freigabe; externe erhalten einen öffentlichen Signaturlink und bestätigen ihre E-Mail mit einem Einmalcode.' }, { question: 'Muss ich die Person zuerst als Kontakt anlegen?', answer: 'Nein, die unterzeichnende Person wird automatisch per E-Mail mit einem Team-Kontakt verknüpft.' }],
      es: [{ question: '¿Cuál es la diferencia entre firmantes internos y externos?', answer: 'Los internos firman dentro de JoAi con aprobación; los externos reciben un enlace público y verifican su correo con un código de un solo uso.' }, { question: '¿Tengo que guardar primero al firmante como contacto?', answer: 'No, el firmante se vincula automáticamente a un contacto del equipo por correo.' }],
      fr: [{ question: 'Quelle est la différence entre signataire interne et externe ?', answer: 'Les internes signent dans JoAi avec validation ; les externes reçoivent un lien public et vérifient leur e-mail avec un code à usage unique.' }, { question: 'Dois-je d’abord enregistrer le signataire comme contact ?', answer: 'Non, le signataire est automatiquement associé à un contact de l’équipe par e-mail.' }],
      it: [{ question: 'Qual è la differenza tra firmatari interni ed esterni?', answer: 'Gli interni firmano dentro JoAi con approvazione; gli esterni ricevono un link pubblico e verificano l’e-mail con un codice monouso.' }, { question: 'Devo salvare prima il firmatario come contatto?', answer: 'No, il firmatario viene collegato automaticamente a un contatto del team tramite e-mail.' }],
      ro: [{ question: 'Care este diferența dintre semnatarii interni și cei externi?', answer: 'Cei interni semnează în JoAi prin aprobare; cei externi primesc un link public și își verifică e-mailul cu un cod unic.' }, { question: 'Trebuie să salvez mai întâi semnatarul ca contact?', answer: 'Nu, semnatarul este asociat automat unui contact al echipei prin e-mail.' }],
    },
  },
  'document-signing-send': {
    keywords: {
      en: ['send for signing', 'request signature', 'sign document', 'signing workflow'],
      de: ['zum Signieren senden', 'Unterschrift anfordern', 'Dokument signieren', 'Signaturablauf'],
      es: ['enviar a firma', 'solicitar firma', 'firmar documento', 'flujo de firma'],
      fr: ['envoyer pour signature', 'demander une signature', 'signer un document', 'flux de signature'],
      it: ['invia per la firma', 'richiedi firma', 'firma documento', 'flusso di firma'],
      ro: ['trimite pentru semnare', 'solicită semnătură', 'semnează document', 'flux de semnare'],
    },
    useCases: {
      en: ['Attach a source PDF, add signers and send a document for signature in one workflow', 'Email external signers their public signing links', 'Sign an internal signer slot while sending for approval'],
      de: ['Quell-PDF anhängen, Unterzeichnende hinzufügen und ein Dokument in einem Ablauf zum Signieren senden', 'Externen Unterzeichnenden ihre öffentlichen Signaturlinks mailen', 'Einen internen Unterzeichnerplatz im selben Freigabeschritt signieren'],
      es: ['Adjuntar un PDF original, añadir firmantes y enviar un documento a firma en un solo flujo', 'Enviar por correo a los firmantes externos sus enlaces públicos', 'Firmar un espacio interno al enviar para aprobación'],
      fr: ['Joindre un PDF source, ajouter des signataires et envoyer un document pour signature en un seul flux', 'Envoyer aux signataires externes leurs liens publics par e-mail', 'Signer un emplacement interne lors de l’envoi pour validation'],
      it: ['Allegare un PDF originale, aggiungere firmatari e inviare un documento per la firma in un unico flusso', 'Inviare via e-mail ai firmatari esterni i loro link pubblici', 'Firmare uno spazio interno durante l’invio per approvazione'],
      ro: ['Atașează un PDF sursă, adaugă semnatari și trimite un document pentru semnare într-un singur flux', 'Trimite prin e-mail semnatarilor externi linkurile publice', 'Semnează un loc intern la trimiterea pentru aprobare'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'Can I attach the PDF and add signers in the same step?', answer: 'Yes, provide a PDF media ID and up to two signers, and the workflow prepares the draft before queueing the signing approval.' }, { question: 'When are external signers emailed?', answer: 'After the signing request is approved, each external signer receives their own public signing link.' }],
      de: [{ question: 'Kann ich PDF und Unterzeichnende im selben Schritt hinzufügen?', answer: 'Ja, gib eine PDF-Medien-ID und bis zu zwei unterzeichnende Personen an; der Ablauf bereitet den Entwurf vor und reiht danach die Freigabe ein.' }, { question: 'Wann werden externe Unterzeichnende gemailt?', answer: 'Nach der Freigabe der Signaturanforderung erhält jede externe Person ihren eigenen öffentlichen Signaturlink.' }],
      es: [{ question: '¿Puedo adjuntar el PDF y añadir firmantes en el mismo paso?', answer: 'Sí, indica un ID de medios PDF y hasta dos firmantes; el flujo prepara el borrador y luego encola la aprobación.' }, { question: '¿Cuándo se envía el correo a los firmantes externos?', answer: 'Tras aprobar la solicitud de firma, cada firmante externo recibe su propio enlace público.' }],
      fr: [{ question: 'Puis-je joindre le PDF et ajouter des signataires dans la même étape ?', answer: 'Oui, indiquez un ID média PDF et jusqu’à deux signataires ; le flux prépare le brouillon puis met la validation en file.' }, { question: 'Quand les signataires externes reçoivent-ils l’e-mail ?', answer: 'Une fois la demande de signature validée, chaque signataire externe reçoit son propre lien public.' }],
      it: [{ question: 'Posso allegare il PDF e aggiungere firmatari nello stesso passaggio?', answer: 'Sì, indica un ID media PDF e fino a due firmatari; il flusso prepara la bozza e poi mette in coda l’approvazione.' }, { question: 'Quando ricevono l’e-mail i firmatari esterni?', answer: 'Dopo l’approvazione della richiesta di firma, ogni firmatario esterno riceve il proprio link pubblico.' }],
      ro: [{ question: 'Pot atașa PDF-ul și adăuga semnatari în același pas?', answer: 'Da, indică un ID media PDF și până la doi semnatari; fluxul pregătește ciorna și apoi pune aprobarea în coadă.' }, { question: 'Când primesc e-mail semnatarii externi?', answer: 'După aprobarea cererii de semnare, fiecare semnatar extern primește propriul link public.' }],
    },
  },
  'document-signing-sign-internal': {
    keywords: {
      en: ['sign internally', 'internal signature', 'approve signature', 'sign document'],
      de: ['intern signieren', 'interne Unterschrift', 'Unterschrift freigeben', 'Dokument signieren'],
      es: ['firmar internamente', 'firma interna', 'aprobar firma', 'firmar documento'],
      fr: ['signer en interne', 'signature interne', 'valider une signature', 'signer un document'],
      it: ['firma internamente', 'firma interna', 'approva firma', 'firma documento'],
      ro: ['semnează intern', 'semnătură internă', 'aprobă semnătura', 'semnează document'],
    },
    useCases: {
      en: ['Sign a pending internal signer slot after the document was sent', 'Record a typed or drawn signature with consent', 'Complete the final signature so the document is sealed'],
      de: ['Einen offenen internen Unterzeichnerplatz nach dem Senden signieren', 'Eine getippte oder gezeichnete Unterschrift mit Zustimmung erfassen', 'Die letzte Unterschrift leisten, damit das Dokument versiegelt wird'],
      es: ['Firmar un espacio interno pendiente después de enviar el documento', 'Registrar una firma escrita o dibujada con consentimiento', 'Completar la última firma para que el documento se selle'],
      fr: ['Signer un emplacement interne en attente après l’envoi du document', 'Enregistrer une signature saisie ou dessinée avec consentement', 'Terminer la dernière signature pour sceller le document'],
      it: ['Firmare uno spazio interno in attesa dopo l’invio del documento', 'Registrare una firma digitata o disegnata con consenso', 'Completare l’ultima firma per sigillare il documento'],
      ro: ['Semnează un loc intern în așteptare după trimiterea documentului', 'Înregistrează o semnătură tastată sau desenată cu consimțământ', 'Finalizează ultima semnătură pentru a sigila documentul'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'Who can sign internally?', answer: 'Team members added with the internal role and permission to manage the document.' }, { question: 'What happens after the last signature?', answer: 'The document is sealed with the signature certificate and emailed to all parties.' }],
      de: [{ question: 'Wer kann intern signieren?', answer: 'Teammitglieder mit interner Rolle und Berechtigung, das Dokument zu verwalten.' }, { question: 'Was passiert nach der letzten Unterschrift?', answer: 'Das Dokument wird mit dem Signaturzertifikat versiegelt und an alle Beteiligten gemailt.' }],
      es: [{ question: '¿Quién puede firmar internamente?', answer: 'Miembros del equipo con rol interno y permiso para gestionar el documento.' }, { question: '¿Qué ocurre tras la última firma?', answer: 'El documento se sella con el certificado de firma y se envía por correo a todas las partes.' }],
      fr: [{ question: 'Qui peut signer en interne ?', answer: 'Les membres de l’équipe avec le rôle interne et la permission de gérer le document.' }, { question: 'Que se passe-t-il après la dernière signature ?', answer: 'Le document est scellé avec le certificat de signature et envoyé par e-mail à toutes les parties.' }],
      it: [{ question: 'Chi può firmare internamente?', answer: 'I membri del team con ruolo interno e permesso di gestire il documento.' }, { question: 'Cosa succede dopo l’ultima firma?', answer: 'Il documento viene sigillato con il certificato di firma e inviato via e-mail a tutte le parti.' }],
      ro: [{ question: 'Cine poate semna intern?', answer: 'Membrii echipei cu rol intern și permisiunea de a gestiona documentul.' }, { question: 'Ce se întâmplă după ultima semnătură?', answer: 'Documentul este sigilat cu certificatul de semnătură și trimis prin e-mail tuturor părților.' }],
    },
  },
  'document-signing-signer-link': {
    keywords: {
      en: ['signing link', 'resend signing link', 'rotate signer link'],
      de: ['Signaturlink', 'Signaturlink erneut senden', 'Signaturlink erneuern'],
      es: ['enlace de firma', 'reenviar enlace de firma', 'renovar enlace de firma'],
      fr: ['lien de signature', 'renvoyer lien de signature', 'renouveler lien de signature'],
      it: ['link di firma', 'reinvia link di firma', 'rinnova link di firma'],
      ro: ['link de semnare', 'retrimite link de semnare', 'regenerează link de semnare'],
    },
    useCases: {
      en: ['Resend a signing link when an external signer lost their email', 'Issue a fresh link for one signer without exposing other signer links', 'Invalidate an old signing link before sharing a new one'],
      de: ['Einen Signaturlink erneut senden, wenn eine externe Person die E-Mail verloren hat', 'Einen neuen Link für eine Person erzeugen, ohne andere Links offenzulegen', 'Einen alten Signaturlink ungültig machen, bevor du einen neuen teilst'],
      es: ['Reenviar un enlace de firma si un firmante externo perdió el correo', 'Generar un enlace nuevo para un firmante sin exponer otros enlaces', 'Invalidar un enlace antiguo antes de compartir uno nuevo'],
      fr: ['Renvoyer un lien de signature si un signataire externe a perdu l’e-mail', 'Émettre un nouveau lien pour un signataire sans exposer les autres liens', 'Invalider un ancien lien avant d’en partager un nouveau'],
      it: ['Reinviare un link di firma se un firmatario esterno ha perso l’e-mail', 'Generare un nuovo link per un firmatario senza esporre gli altri link', 'Invalidare un vecchio link prima di condividerne uno nuovo'],
      ro: ['Retrimite un link de semnare dacă un semnatar extern a pierdut e-mailul', 'Emite un link nou pentru un semnatar fără a expune alte linkuri', 'Invalidează un link vechi înainte de a partaja unul nou'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'Does the old link stop working?', answer: 'Yes, generating a new link immediately invalidates the previous one for that signer.' }, { question: 'Can I use this for internal signers?', answer: 'No, it is for pending external signers who sign through a public link.' }],
      de: [{ question: 'Wird der alte Link ungültig?', answer: 'Ja, das Erzeugen eines neuen Links macht den bisherigen Link für diese Person sofort ungültig.' }, { question: 'Funktioniert das auch bei internen Unterzeichnenden?', answer: 'Nein, es gilt für offene externe Unterzeichnende, die über einen öffentlichen Link signieren.' }],
      es: [{ question: '¿El enlace antiguo deja de funcionar?', answer: 'Sí, generar un enlace nuevo invalida inmediatamente el anterior para ese firmante.' }, { question: '¿Sirve para firmantes internos?', answer: 'No, es para firmantes externos pendientes que firman mediante un enlace público.' }],
      fr: [{ question: 'L’ancien lien cesse-t-il de fonctionner ?', answer: 'Oui, générer un nouveau lien invalide immédiatement le précédent pour ce signataire.' }, { question: 'Est-ce valable pour les signataires internes ?', answer: 'Non, c’est destiné aux signataires externes en attente qui signent via un lien public.' }],
      it: [{ question: 'Il vecchio link smette di funzionare?', answer: 'Sì, generare un nuovo link invalida subito il precedente per quel firmatario.' }, { question: 'Vale per i firmatari interni?', answer: 'No, è per i firmatari esterni in attesa che firmano tramite un link pubblico.' }],
      ro: [{ question: 'Linkul vechi nu mai funcționează?', answer: 'Da, generarea unui link nou îl invalidează imediat pe cel anterior pentru acel semnatar.' }, { question: 'Se aplică și semnatarilor interni?', answer: 'Nu, este pentru semnatarii externi în așteptare care semnează prin link public.' }],
    },
  },
  'document-signing-void': {
    keywords: {
      en: ['void signing', 'cancel signing request', 'stop signatures'],
      de: ['Signatur stornieren', 'Signaturanforderung abbrechen', 'Unterschriften stoppen'],
      es: ['anular firma', 'cancelar solicitud de firma', 'detener firmas'],
      fr: ['annuler signature', 'annuler demande de signature', 'arrêter signatures'],
      it: ['annulla firma', 'annulla richiesta di firma', 'interrompi firme'],
      ro: ['anulează semnare', 'anulează cererea de semnare', 'oprește semnăturile'],
    },
    useCases: {
      en: ['Cancel a sent signing request before it is completed', 'Stop signers from using their signing links', 'Restart a signing process with corrected signers or PDF'],
      de: ['Eine gesendete Signaturanforderung abbrechen, bevor sie abgeschlossen ist', 'Verhindern, dass Unterzeichnende ihre Signaturlinks weiter nutzen', 'Einen Signaturablauf mit korrigierten Personen oder PDF neu starten'],
      es: ['Cancelar una solicitud de firma enviada antes de completarse', 'Impedir que los firmantes sigan usando sus enlaces', 'Reiniciar el proceso con firmantes o PDF corregidos'],
      fr: ['Annuler une demande de signature envoyée avant son achèvement', 'Empêcher les signataires d’utiliser leurs liens', 'Relancer le processus avec des signataires ou un PDF corrigés'],
      it: ['Annullare una richiesta di firma inviata prima del completamento', 'Impedire ai firmatari di usare ancora i loro link', 'Riavviare il processo con firmatari o PDF corretti'],
      ro: ['Anulează o cerere de semnare trimisă înainte de finalizare', 'Împiedică semnatarii să mai folosească linkurile', 'Repornește procesul cu semnatari sau PDF corectate'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'Can I void a document that is already signed?', answer: 'No, fully signed documents cannot be voided.' }, { question: 'What happens to the signing links?', answer: 'All pending signer links are invalidated immediately.' }],
      de: [{ question: 'Kann ich ein bereits signiertes Dokument stornieren?', answer: 'Nein, vollständig signierte Dokumente können nicht storniert werden.' }, { question: 'Was passiert mit den Signaturlinks?', answer: 'Alle offenen Links der Unterzeichnenden werden sofort ungültig.' }],
      es: [{ question: '¿Puedo anular un documento ya firmado?', answer: 'No, los documentos totalmente firmados no se pueden anular.' }, { question: '¿Qué pasa con los enlaces de firma?', answer: 'Todos los enlaces pendientes se invalidan de inmediato.' }],
      fr: [{ question: 'Puis-je annuler un document déjà signé ?', answer: 'Non, un document entièrement signé ne peut pas être annulé.' }, { question: 'Que deviennent les liens de signature ?', answer: 'Tous les liens en attente sont immédiatement invalidés.' }],
      it: [{ question: 'Posso annullare un documento già firmato?', answer: 'No, i documenti completamente firmati non possono essere annullati.' }, { question: 'Cosa succede ai link di firma?', answer: 'Tutti i link in attesa vengono invalidati subito.' }],
      ro: [{ question: 'Pot anula un document deja semnat?', answer: 'Nu, documentele semnate complet nu pot fi anulate.' }, { question: 'Ce se întâmplă cu linkurile de semnare?', answer: 'Toate linkurile în așteptare sunt invalidate imediat.' }],
    },
  },
  'ingest': {
    keywords: {
      en: ['ingest knowledge', 'extract insights', 'save notes', 'remember content', 'process text', 'AI extraction'],
      de: ['Wissen erfassen', 'Erkenntnisse extrahieren', 'Notizen speichern', 'Inhalt merken', 'Text verarbeiten', 'KI Extraktion'],
    },
    useCases: {
      en: [
        'Turn meeting notes into action items and reminders automatically',
        'Save an article and extract key memories and goals from it',
        'Process a support ticket and create contacts, items, and follow-ups',
        'Ingest CRM notes to automatically surface reminders and tasks',
      ],
      de: [
        'Meeting-Notizen automatisch in Aufgaben und Erinnerungen umwandeln',
        'Einen Artikel speichern und wichtige Erinnerungen und Ziele daraus extrahieren',
        'Ein Support-Ticket verarbeiten und Kontakte, Aufgaben und Follow-ups erstellen',
        'CRM-Notizen erfassen, um automatisch Erinnerungen und Aufgaben zu generieren',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'What types of content can be ingested?',
          answer: 'Any text content — notes, articles, meeting transcripts, emails, or URLs to web pages, YouTube videos, and X/Twitter posts.',
        },
        {
          question: 'What happens after ingestion?',
          answer: 'Your agent extracts structured primitives like reminders, action items, goals, and memories from the content and creates them automatically.',
        },
      ],
      de: [
        {
          question: 'Welche Inhalte können erfasst werden?',
          answer: 'Jeglicher Text — Notizen, Artikel, Meeting-Transkripte, E-Mails oder URLs zu Webseiten, YouTube-Videos und X/Twitter-Beiträgen.',
        },
        {
          question: 'Was passiert nach der Erfassung?',
          answer: 'Dein Agent extrahiert strukturierte Primitive wie Erinnerungen, Aufgaben, Ziele und Erinnerungen aus dem Inhalt und legt sie automatisch an.',
        },
      ],
    },
  },
  'contact-message-draft': {
    keywords: {
      en: ['draft contact message', 'personalized CRM message', 'follow-up draft', 'customer message', 'AI message draft'],
      de: ['Kontaktnachricht entwerfen', 'persönliche CRM-Nachricht', 'Follow-up-Entwurf', 'Kundennachricht', 'KI-Nachrichtenentwurf'],
    },
    useCases: {
      en: [
        'Draft a personalized follow-up based on a contact\'s actual conversation history',
        'Prepare a customer check-in for review without sending it automatically',
        'Write an honest first-touch message when no previous interaction exists',
      ],
      de: [
        'Ein persönliches Follow-up anhand des tatsächlichen Gesprächsverlaufs entwerfen',
        'Eine Nachricht zur Kundenpflege vorbereiten, ohne sie automatisch zu senden',
        'Eine ehrliche Erstkontakt-Nachricht verfassen, wenn noch kein Austausch stattgefunden hat',
      ],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Does this action send the message?', answer: 'No. It only returns a draft for review; use a campaign action for approved delivery.' },
        { question: 'What information does the draft use?', answer: 'It uses the contact timeline and any optional verified context you provide.' },
      ],
      de: [
        { question: 'Wird die Nachricht direkt gesendet?', answer: 'Nein. Du erhältst nur einen Entwurf zur Prüfung; für den freigegebenen Versand nutzt du eine Kampagnen-Aktion.' },
        { question: 'Welche Informationen verwendet der Entwurf?', answer: 'Verwendet werden die Kontakt-Zeitachse und optionaler geprüfter Kontext von dir.' },
      ],
    },
  },
  'contact-find-or-create': {
    keywords: {
      en: ['find contact', 'create contact', 'contact lookup', 'find or create', 'CRM', 'address book'],
      de: ['Kontakt suchen', 'Kontakt erstellen', 'Kontakt lookup', 'suchen oder erstellen', 'CRM', 'Adressbuch'],
    },
    useCases: {
      en: [
        'Look up a customer contact by name before assigning them to a task',
        'Create a contact on the fly when recording a new work order',
        'Find an existing contact by email or phone to link to a new order',
      ],
      de: [
        'Einen Kundenkontakt vor der Zuweisung zu einer Aufgabe suchen',
        'Bei der Erfassung eines neuen Arbeitsauftrags automatisch einen Kontakt anlegen',
        'Einen vorhandenen Kontakt per E-Mail oder Telefon finden und mit einer Rechnung verknüpfen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'What happens if multiple contacts match?',
          answer: 'The first matching contact by name, email, or phone is returned. If no match is found, a new contact is created.',
        },
        {
          question: 'Can I link this to other actions?',
          answer: 'Yes, the warp returns a contact ID that can be chained to item creation, invoicing, or other warps.',
        },
      ],
      de: [
        {
          question: 'Was passiert bei mehreren Treffern?',
          answer: 'Der erste passende Kontakt per Name, E-Mail oder Telefon wird zurückgegeben. Bei keinem Treffer wird ein neuer Kontakt angelegt.',
        },
        {
          question: 'Kann ich das mit anderen Aktionen verknüpfen?',
          answer: 'Ja, der Warp gibt eine Kontakt-ID zurück, die mit Aufgabenerstellung, Rechnungen oder anderen Warps verkettet werden kann.',
        },
      ],
    },
  },
  'contact-relation-create': {
    keywords: {
      en: ['contact relation', 'link contacts', 'family tree', 'org chart', 'referral tracking', 'relationship CRM'],
      de: ['Kontaktbeziehung', 'Kontakte verknüpfen', 'Stammbaum', 'Organigramm', 'Empfehlungen verfolgen', 'Beziehungen CRM'],
    },
    useCases: {
      en: [
        'Record that one contact is the parent, child, or spouse of another for a family tree',
        'Model a company structure by linking managers to their direct reports',
        'Track business partners, clients, and suppliers between contacts',
        'Capture referral chains so you can see who brought in whom',
      ],
      de: [
        'Festhalten, dass ein Kontakt Elternteil, Kind oder Ehepartner eines anderen ist, für einen Stammbaum',
        'Eine Unternehmensstruktur abbilden, indem du Vorgesetzte mit ihren Mitarbeitenden verknüpfst',
        'Geschäftspartner:innen, Kund:innen und Lieferant:innen zwischen Kontakten erfassen',
        'Empfehlungsketten festhalten, um zu sehen, wer wen gebracht hat',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'What relation types are supported?', answer: 'Family (parent_of, child_of, spouse_of, sibling_of, aunt_of, nibling_of), personal/social (friend_of — personal friendship, not business partner_of), organization (manages, reports_to, colleague_of), business (partner_of, client_of, supplier_of), and referral (referred_by, referred). Symmetric types include spouse_of, sibling_of, colleague_of, partner_of, and friend_of.' },
        { question: 'Can I add both directions of a relationship?', answer: 'You only need to add it once. Adding the inverse of an existing relation reuses the same link instead of creating a duplicate.' },
        { question: 'Can I link contacts from different teams?', answer: 'No. Both contacts must belong to the same team.' },
      ],
      de: [
        { question: 'Welche Beziehungstypen werden unterstützt?', answer: 'Familie (parent_of, child_of, spouse_of, sibling_of, aunt_of, nibling_of), persönlich/sozial (friend_of — persönliche Freundschaft, nicht Geschäftspartner partner_of), Organisation (manages, reports_to, colleague_of), Geschäft (partner_of, client_of, supplier_of) und Empfehlung (referred_by, referred). Symmetrische Typen sind u. a. spouse_of, sibling_of, colleague_of, partner_of und friend_of.' },
        { question: 'Muss ich beide Richtungen einer Beziehung erfassen?', answer: 'Nein, einmal genügt. Die Gegenrichtung einer bestehenden Beziehung verwendet dieselbe Verknüpfung statt ein Duplikat anzulegen.' },
        { question: 'Kann ich Kontakte aus verschiedenen Teams verknüpfen?', answer: 'Nein. Beide Kontakte müssen zum selben Team gehören.' },
      ],
    },
  },
  'contact-relation-update': {
    keywords: {
      en: ['edit contact relation', 'add relationship note', 'update relation', 'annotate relationship', 'referral note'],
      de: ['Kontaktbeziehung bearbeiten', 'Beziehungsnotiz hinzufügen', 'Beziehung aktualisieren', 'Beziehung kommentieren', 'Empfehlungsnotiz'],
    },
    useCases: {
      en: [
        'Correct a relation that was recorded with the wrong type',
        'Add a short note explaining how two contacts met',
        'Record what a referral was about after the intro happened',
      ],
      de: [
        'Eine Beziehung korrigieren, die mit dem falschen Typ erfasst wurde',
        'Eine kurze Notiz ergänzen, wie sich zwei Kontakte kennengelernt haben',
        'Festhalten, worum es bei einer Empfehlung ging, nachdem das Intro erfolgt ist',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'Can I change the relation type?', answer: 'Yes. Pass a new type and the relation is re-pointed automatically; it is rejected if that relation already exists.' },
        { question: 'Can I remove a note?', answer: 'Yes. Send an empty string as the note to clear it.' },
      ],
      de: [
        { question: 'Kann ich den Beziehungstyp ändern?', answer: 'Ja. Übergib einen neuen Typ, und die Beziehung wird automatisch neu ausgerichtet; sie wird abgelehnt, wenn diese Beziehung bereits existiert.' },
        { question: 'Kann ich eine Notiz entfernen?', answer: 'Ja. Sende einen leeren String als Notiz, um sie zu löschen.' },
      ],
    },
  },
  'contact-relations-list': {
    keywords: {
      en: ['list contact relations', 'contact network', 'who referred whom', 'team structure', 'contact connections'],
      de: ['Kontaktbeziehungen auflisten', 'Kontaktnetzwerk', 'wer wen empfohlen hat', 'Teamstruktur', 'Kontaktverbindungen'],
    },
    useCases: {
      en: [
        'Review all family members linked to a contact',
        'See who reports to a manager before planning a team change',
        'Check how a customer originally found the business',
        'Browse partners, clients, and suppliers around a contact',
      ],
      de: [
        'Alle mit einem Kontakt verknüpften Familienmitglieder durchsehen',
        'Sehen, wer einer Führungskraft unterstellt ist, bevor du eine Teamänderung planst',
        'Nachvollziehen, wie eine Kundin ursprünglich zum Unternehmen gefunden hat',
        'Partner:innen, Kund:innen und Lieferant:innen rund um einen Kontakt durchsehen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'Does the list show both directions?', answer: 'Yes. Relations are returned from the contact\'s point of view, so an incoming relation appears with its inverse type and an incoming direction.' },
        { question: 'What does each entry include?', answer: 'The relation type, its category, the direction, and the linked contact\'s ID, name, avatar, company, and title.' },
      ],
      de: [
        { question: 'Zeigt die Liste beide Richtungen?', answer: 'Ja. Beziehungen werden aus Sicht des Kontakts zurückgegeben, daher erscheint eine eingehende Beziehung mit ihrem Gegenrichtungstyp und der Richtung "incoming".' },
        { question: 'Was enthält jeder Eintrag?', answer: 'Beziehungstyp, Kategorie, Richtung sowie ID, Name, Profilbild, Firma und Position des verknüpften Kontakts.' },
      ],
    },
  },
  'contact-relation-delete': {
    keywords: {
      en: ['delete contact relation', 'unlink contacts', 'remove relation', 'remove family link', 'fix CRM relation'],
      de: ['Kontaktbeziehung löschen', 'Kontakte entknüpfen', 'Beziehung entfernen', 'Familienverknüpfung entfernen', 'CRM-Beziehung korrigieren'],
    },
    useCases: {
      en: [
        'Remove a relation that was recorded by mistake',
        'Unlink two contacts after a business partnership ends',
        'Clean up an outdated manager or report link',
      ],
      de: [
        'Eine versehentlich erfasste Beziehung entfernen',
        'Zwei Kontakte entknüpfen, nachdem eine Geschäftspartnerschaft endet',
        'Eine veraltete Vorgesetzten- oder Mitarbeiterverknüpfung bereinigen',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'Does deleting a relation delete the contacts?', answer: 'No. Only the link between them is removed; both contacts stay untouched.' },
        { question: 'Can I delete a relation from either contact?', answer: 'Yes. The relation can be removed from either side of the link.' },
      ],
      de: [
        { question: 'Löscht das Löschen einer Beziehung auch die Kontakte?', answer: 'Nein. Nur die Verknüpfung wird entfernt; beide Kontakte bleiben unverändert.' },
        { question: 'Kann ich eine Beziehung von beiden Kontakten aus löschen?', answer: 'Ja. Die Beziehung lässt sich von beiden Seiten der Verknüpfung entfernen.' },
      ],
    },
  },
  'loyalty-enroll': {
    keywords: {
      en: ['enroll loyalty program', 'register loyalty card', 'sign up rewards', 'start collecting points', 'loyalty membership'],
      de: ['Treueprogramm anmelden', 'Treuekarte registrieren', 'Punkte sammeln beginnen', 'Kundenkarte ausstellen'],
    },
    useCases: {
      en: [
        'Enroll a walk-in customer in the loyalty program during checkout',
        'Register an online customer after their first purchase',
        'Add a regular guest to the rewards program automatically',
      ],
      de: [
        'Einen Laufkunden an der Kasse im Treueprogramm anmelden',
        'Einen Online-Kunden nach dem ersten Einkauf registrieren',
        'Einen Stammgast automatisch ins Prämienprogramm aufnehmen',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does the customer need to have a contact record first?', answer: 'Yes, use Find or Create Contact first to get the contact ID, then chain this action.' },
        { question: 'What happens after enrollment?', answer: 'The customer is enrolled and automatically receives their digital pass link via their preferred channel.' },
        { question: 'Can I enroll the same customer twice?', answer: 'No, a contact can only be enrolled once. The action returns the existing account if already enrolled.' },
      ],
      de: [
        { question: 'Muss der Kunde bereits als Kontakt existieren?', answer: 'Ja, nutze zuerst Kontakt suchen oder erstellen, um die Kontakt-ID zu erhalten, und verketten dann diese Aktion.' },
        { question: 'Was passiert nach der Anmeldung?', answer: 'Der Kunde wird angemeldet und erhält automatisch seinen digitalen Kartenlink über den bevorzugten Kanal.' },
        { question: 'Kann ich denselben Kunden zweimal anmelden?', answer: 'Nein, ein Kontakt kann nur einmal angemeldet werden. Die Aktion gibt das bestehende Konto zurück, falls bereits angemeldet.' },
      ],
    },
  },
  'loyalty-signup-phone': {
    keywords: {
      en: ['join loyalty program whatsapp', 'loyalty signup phone', 'sign up for rewards', 'whatsapp loyalty card', 'new customer enrollment'],
      de: ['Treueprogramm WhatsApp beitreten', 'Treueprogramm Anmeldung Telefon', 'Punkte sammeln anmelden', 'WhatsApp Treuekarte', 'Neukunden anmelden'],
    },
    useCases: {
      en: [
        'Enroll customers from a website or landing page form with just their name and phone',
        'Sign up walk-in customers at the counter to start earning stamps',
        'Collect new loyalty members via WhatsApp without a physical card',
      ],
      de: [
        'Kunden über ein Formular auf der Website mit nur Name und Telefon anmelden',
        'Laufkunden an der Kasse anmelden, damit sie Stempel sammeln können',
        'Neue Treue-Mitglieder per WhatsApp gewinnen, ganz ohne physische Karte',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does the customer need to exist as a contact first?', answer: 'No, the contact is created automatically from the name and phone number if it does not exist yet.' },
        { question: 'How does the customer get their loyalty card?', answer: 'They receive the digital pass link on WhatsApp right after signing up.' },
        { question: 'Can a customer sign up twice?', answer: 'No, reusing the same phone number returns the existing membership instead of creating a duplicate.' },
      ],
      de: [
        { question: 'Muss der Kunde bereits als Kontakt existieren?', answer: 'Nein, der Kontakt wird bei Bedarf automatisch aus Name und Telefonnummer angelegt.' },
        { question: 'Wie erhält der Kunde seine Treuekarte?', answer: 'Direkt nach der Anmeldung bekommt er den Link zur digitalen Karte per WhatsApp.' },
        { question: 'Kann sich ein Kunde zweimal anmelden?', answer: 'Nein, bei derselben Telefonnummer wird die bestehende Mitgliedschaft zurückgegeben statt ein Duplikat anzulegen.' },
      ],
    },
  },
  'loyalty-signup-email': {
    keywords: {
      en: ['join loyalty program email', 'loyalty signup email', 'sign up for rewards online', 'digital loyalty card email', 'email enrollment'],
      de: ['Treueprogramm per E-Mail beitreten', 'Treueprogramm Anmeldung E-Mail', 'Punkte sammeln online anmelden', 'digitale Treuekarte E-Mail', 'Anmeldung per E-Mail'],
    },
    useCases: {
      en: [
        'Enroll newsletter or website form subscribers with just their name and email',
        'Send the loyalty card to online customers who sign up without a phone number',
        'Build a loyalty email list for customers who prefer email over WhatsApp',
      ],
      de: [
        'Newsletter- oder Website-Abonnenten mit nur Name und E-Mail anmelden',
        'Online-Kunden ohne Telefonnummer die Treuekarte per E-Mail zusenden',
        'Treue-Mitglieder per E-Mail gewinnen, die WhatsApp nicht bevorzugen',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I sign up a customer with only an email address?', answer: 'Yes, the contact is created from the name and email address and receives the card by email.' },
        { question: 'What if the email is already a member?', answer: 'The existing membership is returned instead of creating a duplicate.' },
        { question: 'Which channel is used to deliver the card?', answer: 'The card is emailed, since no phone number is provided for WhatsApp.' },
      ],
      de: [
        { question: 'Kann ich einen Kunden nur mit E-Mail-Adresse anmelden?', answer: 'Ja, der Kontakt wird aus Name und E-Mail-Adresse angelegt und erhält die Karte per E-Mail.' },
        { question: 'Was passiert, wenn die E-Mail schon Mitglied ist?', answer: 'Die bestehende Mitgliedschaft wird zurückgegeben statt ein Duplikat anzulegen.' },
        { question: 'Über welchen Kanal wird die Karte zugestellt?', answer: 'Die Karte wird per E-Mail verschickt, da keine Telefonnummer für WhatsApp vorhanden ist.' },
      ],
    },
  },
  'order-create': {
    keywords: {
      en: ['create order', 'billing order', 'generate invoice', 'bill customer', 'order from products', 'service date', 'Leistungsdatum', 'invoice recipient'],
      de: ['Bestellung erstellen', 'Rechnung erstellen', 'Kunde abrechnen', 'Produktbestellung', 'Leistungsdatum', 'Rechnungsempfänger'],
    },
    useCases: {
      en: ['Bill a customer for products used during a service call', 'Generate an order with invoice from team products', 'Send invoice emails to a different contact'],
      de: ['Kunden für verbaute Materialien abrechnen', 'Bestellung mit Rechnung aus Team-Produkten erstellen', 'Rechnungs-E-Mails an einen anderen Kontakt senden'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'What is the difference between an order and an invoice?', answer: 'An order is created through the billing system and automatically generates an invoice with a payment URL.' },
        { question: 'Can I use products not in my catalog?', answer: 'Products must exist in your team catalog. Create missing products first via Product Create.' },
        { question: 'Can another contact receive the invoice?', answer: 'Yes. Set invoiceContactId to that contact while the customer remains the buyer on the invoice.' },
      ],
      de: [
        { question: 'Was ist der Unterschied zwischen Bestellung und Rechnung?', answer: 'Eine Bestellung wird im Abrechnungssystem erstellt und erzeugt automatisch eine Rechnung mit Zahlungslink.' },
        { question: 'Kann ich Produkte verwenden, die nicht in meinem Katalog sind?', answer: 'Produkte müssen im Team-Katalog existieren. Fehlende Produkte zuerst via Produkt erstellen anlegen.' },
        { question: 'Kann ein anderer Kontakt die Rechnung erhalten?', answer: 'Ja. Setze invoiceContactId auf diesen Kontakt; der Kunde bleibt der Käufer auf der Rechnung.' },
      ],
    },
  },
  'order-notify': {
    keywords: {
      en: ['notify contact', 'order confirmation email', 'send confirmation', 'payment reminder', 'pending order email', 'invoice email'],
      de: ['Kontakt benachrichtigen', 'Bestellbestätigung', 'Bestätigung senden', 'Zahlungserinnerung', 'ausstehende Bestellung', 'Rechnungs-E-Mail'],
    },
    useCases: {
      en: [
        'Email a pending order confirmation to the customer',
        'Resend branded order confirmation with invoice',
        'Send a payment reminder for an unpaid pending shop order',
      ],
      de: [
        'Bestellbestätigung an den Kunden senden',
        'Gebrandete Bestellbestätigung mit Rechnung erneut senden',
        'Zahlungserinnerung für eine unbezahlte Shop-Bestellung senden',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Who receives the email?', answer: 'The customer contact on the order (not a separate invoice recipient).' },
        { question: 'Which agent sends it?', answer: 'The executing agent is used as the sender.' },
        { question: 'When do I use payment-reminder?', answer: 'Only for unpaid pending shop orders (not quotes). Use confirmation otherwise.' },
      ],
      de: [
        { question: 'Wer erhält die E-Mail?', answer: 'Der Kundenkontakt der Bestellung (nicht ein separater Rechnungsempfänger).' },
        { question: 'Welcher Agent sendet?', answer: 'Der ausführende Agent wird als Absender verwendet.' },
        { question: 'Wann nutze ich payment-reminder?', answer: 'Nur für unbezahlte ausstehende Shop-Bestellungen (keine Angebote). Sonst confirmation.' },
      ],
    },
  },
  'order-update': {
    keywords: {
      en: ['update order', 'change order status', 'change invoice date', 'change service date', 'invoice recipient', 'price mode', 'net price', 'excl VAT'],
      de: ['Bestellung aktualisieren', 'Bestellstatus ändern', 'Rechnungsdatum ändern', 'Leistungsdatum ändern', 'Rechnungsempfänger', 'Preismodus', 'Nettopreis', 'zzgl MwSt'],
    },
    useCases: {
      en: ['Change order dates, status, or price mode', 'Assign or clear a separate invoice recipient', 'Switch an invoice between net and gross prices'],
      de: ['Datumsangaben, Status oder Preismodus einer Bestellung ändern', 'Separaten Rechnungsempfänger zuweisen oder entfernen', 'Rechnung zwischen Netto- und Bruttopreisen umschalten'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does changing the invoice recipient change the buyer?', answer: 'No. It only controls which contact receives invoice emails.' },
        { question: 'How do I use the customer again?', answer: 'Send an empty invoiceContactId to clear the separate recipient.' },
        { question: 'What does priceMode do?', answer: 'Set "net" for prices excl. VAT or "gross" for incl. VAT. Tax is recalculated and the invoice PDF is regenerated.' },
      ],
      de: [
        { question: 'Ändert der Rechnungsempfänger den Käufer?', answer: 'Nein. Er legt nur fest, welcher Kontakt Rechnungs-E-Mails erhält.' },
        { question: 'Wie verwende ich wieder den Kundenkontakt?', answer: 'Sende invoiceContactId leer, um den separaten Empfänger zu entfernen.' },
        { question: 'Was bewirkt priceMode?', answer: 'Setze "net" für Preise zzgl. MwSt. oder "gross" für inkl. MwSt. Die Steuer wird neu berechnet und die Rechnungs-PDF neu erzeugt.' },
      ],
    },
  },
  'checkout-place-order': {
    keywords: {
      en: ['place order', 'checkout', 'shop order', 'guest checkout', 'storefront order'],
      de: ['Bestellung aufgeben', 'Checkout', 'Shop-Bestellung', 'Gast-Checkout'],
    },
    useCases: {
      en: ['Place a storefront order with shipping or pickup fulfillment', 'Complete guest checkout with cart items and addresses'],
      de: ['Storefront-Bestellung mit Versand oder Abholung aufgeben', 'Gast-Checkout mit Warenkorb und Adressen abschließen'],
    },
    category: 'commerce',
  },
  'fulfillment-create': {
    keywords: {
      en: ['create fulfillment', 'ship order', 'pickup ready', 'tracking number'],
      de: ['Fulfillment erstellen', 'Bestellung versenden', 'Abholung bereit', 'Sendungsnummer'],
    },
    useCases: {
      en: ['Mark order items as shipped with tracking', 'Create a pickup fulfillment for an order'],
      de: ['Bestellpositionen als versendet markieren', 'Abhol-Fulfillment für eine Bestellung erstellen'],
    },
    category: 'commerce',
  },
  'shipping-zone-list': {
    keywords: {
      en: ['shipping zones', 'delivery zones', 'shipping rates setup'],
      de: ['Versandzonen', 'Lieferzonen', 'Versandtarife'],
    },
    useCases: {
      en: ['View configured shipping zones and rates for the shop'],
      de: ['Konfigurierte Versandzonen und Tarife des Shops anzeigen'],
    },
    category: 'commerce',
  },
  'tax-class-list': {
    keywords: {
      en: ['tax rates', 'VAT rates', 'tax classes', 'Steuersätze'],
      de: ['Steuersätze', 'Umsatzsteuer', 'MwSt', 'VAT'],
    },
    useCases: {
      en: ['View configured VAT / tax rates for the shop'],
      de: ['Konfigurierte Steuersätze des Shops anzeigen'],
    },
    category: 'commerce',
  },
  'tax-class-create': {
    keywords: {
      en: ['create tax rate', 'add VAT rate', 'reduced tax', 'food VAT'],
      de: ['Steuersatz erstellen', 'ermäßigte USt', 'Lebensmittel MwSt'],
    },
    useCases: {
      en: ['Add a reduced or special VAT rate for products'],
      de: ['Einen ermäßigten oder speziellen Steuersatz für Produkte anlegen'],
    },
    category: 'commerce',
  },
  'tax-class-update': {
    keywords: {
      en: ['update tax rate', 'edit VAT rate', 'change tax class'],
      de: ['Steuersatz ändern', 'USt anpassen'],
    },
    useCases: {
      en: ['Change an existing VAT rate name or percentage'],
      de: ['Namen oder Prozentsatz eines bestehenden Steuersatzes ändern'],
    },
    category: 'commerce',
  },
  'tax-class-delete': {
    keywords: {
      en: ['delete tax rate', 'remove VAT rate'],
      de: ['Steuersatz löschen', 'USt entfernen'],
    },
    useCases: {
      en: ['Remove a non-default tax rate from the shop'],
      de: ['Einen Nicht-Standard-Steuersatz aus dem Shop entfernen'],
    },
    category: 'commerce',
  },
  'bank-account-list': {
    keywords: {
      en: ['bank accounts', 'IBAN', 'bank account list', 'bookkeeping bank'],
      de: ['Bankkonten', 'IBAN', 'Bankkonto Liste', 'Buchhaltung Bank'],
    },
    useCases: {
      en: ['Find a bank account ID before importing a statement', 'Review linked bank accounts and ledger accounts'],
      de: ['Bankkonto-ID vor dem Import finden', 'Verknüpfte Bank- und Sachkonten prüfen'],
    },
    category: 'commerce',
  },
  'bank-transaction-list': {
    keywords: {
      en: ['bank transactions', 'statement lines', 'imported transactions', 'bank movements'],
      de: ['Bankumsätze', 'Kontoauszug Zeilen', 'importierte Umsätze', 'Bankbewegungen'],
    },
    useCases: {
      en: ['Review imported bank statement lines', 'Filter transactions by account, status, date or counterparty'],
      de: ['Importierte Kontoauszugzeilen prüfen', 'Umsätze nach Konto, Status, Datum oder Gegenpartei filtern'],
    },
    category: 'commerce',
  },
  'bank-transaction-import': {
    keywords: {
      en: ['import bank statement', 'N26 CSV', 'CAMT.053', 'bank import', 'CSV mapping'],
      de: ['Bankauszug importieren', 'N26 CSV', 'CAMT.053', 'Bankimport', 'CSV-Zuordnung'],
    },
    useCases: {
      en: ['Import an N26 CSV export into a bank account', 'Import a CAMT.053 XML statement', 'Import a mapped generic CSV without creating duplicates'],
      de: ['N26-CSV-Export in ein Bankkonto importieren', 'CAMT.053-XML-Auszug importieren', 'Zugeordnetes CSV ohne Duplikate importieren'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does importing create bookings?', answer: 'No. It only imports bank lines and never touches the ledger.' },
        { question: 'What happens on re-import?', answer: 'Existing rows are skipped by external ID or stable hash.' },
      ],
      de: [
        { question: 'Erzeugt der Import Buchungen?', answer: 'Nein. Er importiert nur Bankzeilen und verändert das Journal nicht.' },
        { question: 'Was passiert bei erneutem Import?', answer: 'Bestehende Zeilen werden über externe ID oder stabilen Hash übersprungen.' },
      ],
    },
  },
  'ledger-account-list': {
    keywords: {
      en: ['ledger accounts', 'chart of accounts', 'bookkeeping accounts', 'accounting codes'],
      de: ['Sachkonten', 'Kontenplan', 'Buchhaltungskonten', 'Kontocode'],
    },
    useCases: {
      en: ['Find a ledger account code or hash ID before booking', 'Review the team chart of accounts'],
      de: ['Kontocode oder Hash-ID vor der Buchung finden', 'Kontenplan des Teams prüfen'],
    },
    category: 'commerce',
  },
  'tax-code-list': {
    keywords: {
      en: ['bookkeeping tax codes', 'UVA codes', 'VAT codes', 'ledger tax rates'],
      de: ['Buchhaltungs-Steuercodes', 'UVA-Kennzahlen', 'Steuercodes', 'USt-Codes'],
    },
    useCases: {
      en: ['Map an invoice VAT rate to a bookkeeping tax code', 'Review UVA report fields for a tax code'],
      de: ['Rechnungs-USt-Satz einem Buchhaltungs-Steuercode zuordnen', 'UVA-Kennzahlen eines Steuercodes prüfen'],
    },
    category: 'commerce',
  },
  'ledger-entry-list': {
    keywords: {
      en: ['list bookings', 'journal entries', 'ledger entries', 'bookings by period', 'find booking'],
      de: ['Buchungen anzeigen', 'Journalbuchungen', 'Buchungen nach Zeitraum', 'Buchung finden'],
    },
    useCases: {
      en: ['Review bookings for a period', 'Find a booking ID to reverse', 'Filter bookings by order, account, or source'],
      de: ['Buchungen eines Zeitraums prüfen', 'Buchungs-ID zum Stornieren finden', 'Buchungen nach Bestellung, Konto oder Quelle filtern'],
    },
    category: 'commerce',
  },
  'ledger-entry-get': {
    keywords: {
      en: ['show booking', 'ledger entry lines', 'booking detail', 'journal entry detail'],
      de: ['Buchung anzeigen', 'Buchungszeilen', 'Buchungsdetails', 'Journalbuchung prüfen'],
    },
    useCases: {
      en: ['Inspect every debit and credit line before reversing', 'Check tax code and VAT amounts on a booking'],
      de: ['Alle Soll- und Haben-Zeilen vor dem Storno prüfen', 'Steuercode und USt-Betrag einer Buchung prüfen'],
    },
    category: 'commerce',
  },
  'vat-summary': {
    keywords: {
      en: ['VAT summary', 'UVA summary', 'tax summary', 'output VAT', 'input VAT'],
      de: ['USt-Auswertung', 'UVA-Auswertung', 'Steuerübersicht', 'Umsatzsteuer', 'Vorsteuer'],
    },
    useCases: {
      en: ['Calculate UVA fields for a month or quarter', 'Review output VAT and reverse-charge figures'],
      de: ['UVA-Kennzahlen für Monat oder Quartal berechnen', 'Umsatzsteuer und Reverse-Charge-Werte prüfen'],
    },
    category: 'commerce',
  },
  'ledger-entry-create': {
    keywords: {
      en: ['create booking', 'manual booking', 'double-entry entry', 'journal entry', 'book revenue'],
      de: ['Buchung erstellen', 'manuelle Buchung', 'doppelte Buchung', 'Journalbuchung', 'Erlös buchen'],
    },
    useCases: {
      en: ['Book a balanced manual journal entry', 'Record a correction with explicit debit and credit lines'],
      de: ['Ausgeglichene manuelle Journalbuchung erfassen', 'Korrektur mit expliziten Soll- und Haben-Zeilen buchen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I edit a booking later?', answer: 'No. Final journal entries are immutable. Use reversal and a new entry instead.' },
        { question: 'How do I attach a document?', answer: 'Upload it to the team media library first, then pass its media hash ID.' },
      ],
      de: [
        { question: 'Kann ich eine Buchung später bearbeiten?', answer: 'Nein. Endgültige Buchungen sind unveränderlich. Nutze Storno und eine neue Buchung.' },
        { question: 'Wie hänge ich einen Beleg an?', answer: 'Lade ihn zuerst in die Team-Medienbibliothek und übergib dann die Medien-Hash-ID.' },
      ],
    },
  },
  'ledger-revenue-entry-create': {
    keywords: {
      en: ['book order revenue', 'order revenue', 'book invoice', 'revenue booking', 'cash accrual'],
      de: ['Bestellerlös buchen', 'Erlösbuchung', 'Rechnung buchen', 'Einnahmen buchen', 'E/A oder Soll'],
    },
    useCases: {
      en: ['Book an order using its invoice net and VAT amounts', 'Post revenue on payment date in cash mode', 'Post revenue to receivables in accrual mode'],
      de: ['Bestellung mit Rechnungsnetto und USt buchen', 'Erlös im E/A-Modus am Zahlungsdatum buchen', 'Erlös im Soll-Modus auf Forderungen buchen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Which date is used in cash mode?', answer: 'The payment date, or the explicit paidAt date when provided.' },
        { question: 'What happens in accrual mode?', answer: 'Revenue is booked to receivables on the invoice date.' },
      ],
      de: [
        { question: 'Welches Datum wird im E/A-Modus verwendet?', answer: 'Das Zahlungsdatum oder das explizit übergebene paidAt-Datum.' },
        { question: 'Was passiert im Soll-Modus?', answer: 'Der Erlös wird am Rechnungsdatum auf Forderungen gebucht.' },
      ],
    },
  },
  'ledger-entry-reverse': {
    keywords: {
      en: ['reverse booking', 'cancel booking', 'storno', 'correct journal entry'],
      de: ['Buchung stornieren', 'Storno', 'Buchung korrigieren', 'Journalbuchung korrigieren'],
    },
    useCases: {
      en: ['Correct a wrong booking without editing it', 'Reverse every debit and credit on an entry'],
      de: ['Falsche Buchung ohne Bearbeitung korrigieren', 'Alle Soll- und Haben-Zeilen einer Buchung stornieren'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does reversal delete the original?', answer: 'No. It creates a new entry linked to the original.' },
        { question: 'Can I reverse a reversal?', answer: 'No. Create a new booking instead.' },
      ],
      de: [
        { question: 'Löscht das Storno die ursprüngliche Buchung?', answer: 'Nein. Es wird eine neue, verknüpfte Buchung erstellt.' },
        { question: 'Kann ich ein Storno stornieren?', answer: 'Nein. Erstelle stattdessen eine neue Buchung.' },
      ],
    },
  },
  'ledger-account-create': {
    keywords: {
      en: ['create ledger account', 'add account', 'chart of accounts', 'VAT account'],
      de: ['Konto anlegen', 'Sachkonto erstellen', 'Kontenplan erweitern', 'Steuerkonto'],
    },
    useCases: {
      en: ['Add a missing expense or revenue account before booking', 'Add a reverse-charge or acquisition VAT account'],
      de: ['Fehlendes Aufwands- oder Erlöskonto vor der Buchung anlegen', 'Reverse-Charge- oder Erwerbsteuerkonto anlegen'],
    },
    category: 'commerce',
  },
  'trial-balance': {
    keywords: {
      en: ['trial balance', 'account balances', 'balance list', 'ledger totals'],
      de: ['Saldenliste', 'Kontensalden', 'Summen und Salden', 'Kontostände'],
    },
    useCases: {
      en: ['Compare account totals for a year or quarter', 'Check debit and credit per account'],
      de: ['Kontensummen für ein Jahr oder Quartal vergleichen', 'Soll und Haben je Konto prüfen'],
    },
    category: 'commerce',
  },
  'ledger-period-lock': {
    keywords: {
      en: ['lock period', 'close month', 'close quarter', 'bookkeeping lock'],
      de: ['Zeitraum sperren', 'Monat abschließen', 'Quartal abschließen', 'Buchhaltung sperren'],
    },
    useCases: {
      en: ['Close a month or quarter for bookkeeping', 'Prevent new bookings in a completed period'],
      de: ['Monat oder Quartal für die Buchhaltung abschließen', 'Neue Buchungen in einem abgeschlossenen Zeitraum verhindern'],
    },
    category: 'commerce',
  },
  'service-list': {
    keywords: {
      en: ['list services', 'view services', 'service catalog', 'billable services', 'appointment services', 'inactive services', 'private services'],
      de: ['Dienstleistungen anzeigen', 'Service-Katalog', 'abrechenbare Leistungen', 'Termin-Dienstleistungen', 'inaktive Dienstleistungen', 'private Dienstleistungen'],
    },
    useCases: {
      en: [
        'View all services and hourly rates in your team catalog, including private and inactive',
        'Find a service ID to use in appointment settings',
        'Find obsolete duplicate services to delete',
      ],
      de: [
        'Alle Dienstleistungen und Stundensätze im Team-Katalog anzeigen, inklusive privat und inaktiv',
        'Eine Service-ID für die Termineinstellungen finden',
        'Veraltete doppelte Dienstleistungen zum Löschen finden',
      ],
    },
    category: 'productivity',
  },
  'service-create': {
    keywords: {
      en: ['create service', 'add service', 'new billable service', 'appointment type', 'service catalog', 'bookable service', 'public service', 'booking form fields'],
      de: ['Dienstleistung erstellen', 'Service hinzufügen', 'neue abrechenbare Leistung', 'Terminart', 'Service-Katalog', 'buchbare Dienstleistung', 'Buchungsformular-Felder'],
    },
    useCases: {
      en: [
        'Add a new service type for appointment booking',
        'Create a billable service with a set price and duration',
        'Set up consultation, maintenance, or repair service offerings',
        'List a service in the store without enabling appointment booking',
        'Collect booking details such as phone or address before an appointment',
      ],
      de: [
        'Einen neuen Dienstleistungstyp für Terminbuchungen hinzufügen',
        'Eine abrechenbare Dienstleistung mit festem Preis und Dauer erstellen',
        'Beratungs-, Wartungs- oder Reparaturleistungen anlegen',
        'Eine Dienstleistung im Store listen, ohne Terminbuchung zu aktivieren',
        'Buchungsdetails wie Telefon oder Adresse vor einem Termin abfragen',
      ],
    },
    category: 'productivity',
  },
  'service-update': {
    keywords: {
      en: ['update service', 'edit service', 'change service price', 'modify service duration', 'service settings', 'enable booking', 'disable booking', 'booking form fields'],
      de: ['Dienstleistung aktualisieren', 'Service bearbeiten', 'Preis ändern', 'Dauer anpassen', 'Service-Einstellungen', 'Buchung aktivieren', 'Buchung deaktivieren', 'Buchungsformular-Felder'],
    },
    useCases: {
      en: [
        'Change the price of an existing service',
        'Update the duration of a service for appointment booking',
        'Activate or deactivate a service in your catalog',
        'Make a service public in the store but not bookable',
        'Enable or disable appointment booking for a service',
        'Add, change, or remove booking detail fields for a service',
      ],
      de: [
        'Den Preis einer bestehenden Dienstleistung ändern',
        'Die Dauer einer Dienstleistung für Terminbuchungen anpassen',
        'Eine Dienstleistung im Katalog aktivieren oder deaktivieren',
        'Eine Dienstleistung im Store listen, aber nicht buchbar machen',
        'Terminbuchung für eine Dienstleistung aktivieren oder deaktivieren',
        'Buchungsdetails einer Dienstleistung hinzufügen, ändern oder entfernen',
      ],
    },
    category: 'productivity',
  },
  'service-resource-requirements-get': {
    keywords: { en: ['service resource requirements', 'booking resources per service', 'resource allocation'], de: ['Ressourcenanforderungen', 'Buchungsressourcen pro Dienstleistung'] },
    useCases: { en: ['Inspect which resources a service needs', 'Troubleshoot booking resource allocation'], de: ['Anzeigen, welche Ressourcen eine Dienstleistung braucht', 'Ressourcenzuweisung prüfen'] },
    category: 'productivity',
  },
  'service-resource-requirements-upsert': {
    keywords: { en: ['set service requirements', 'require practitioner room', 'booking resource requirement'], de: ['Ressourcenanforderungen setzen', 'Mitarbeiter Raum erforderlich'] },
    useCases: { en: ['Require a practitioner and a room for a service', 'Clear service resource requirements'], de: ['Mitarbeiter und Raum für eine Dienstleistung verlangen', 'Ressourcenanforderungen entfernen'] },
    category: 'productivity',
  },
  'service-forms-get': {
    keywords: { en: ['service forms', 'intake forms', 'required forms'], de: ['Dienstleistungsformulare', 'Pflichtformulare'] },
    useCases: { en: ['See which intake forms are linked to a service'], de: ['Verknüpfte Formulare einer Dienstleistung anzeigen'] },
    category: 'productivity',
  },
  'service-forms-upsert': {
    keywords: { en: ['set service forms', 'require intake form', 'booking form attachment'], de: ['Formulare einer Dienstleistung setzen', 'Pflichtformular Buchung'] },
    useCases: { en: ['Require an intake form before booking a service', 'Unlink all forms from a service'], de: ['Pflichtformular vor der Buchung verlangen', 'Alle Formulare von einer Dienstleistung entfernen'] },
    category: 'productivity',
  },
  'service-delete': {
    keywords: {
      en: ['delete service', 'remove service', 'archive service', 'service catalog cleanup'],
      de: ['Dienstleistung löschen', 'Service entfernen', 'Service archivieren', 'Katalog bereinigen'],
    },
    useCases: {
      en: [
        'Remove an outdated service from your team catalog',
        'Delete a service that is no longer offered',
        'Clean up duplicate or unused service entries',
      ],
      de: [
        'Eine veraltete Dienstleistung aus dem Team-Katalog entfernen',
        'Eine nicht mehr angebotene Dienstleistung löschen',
        'Doppelte oder ungenutzte Service-Einträge bereinigen',
      ],
    },
    category: 'productivity',
  },
  'service-subscribe': {
    keywords: {
      en: ['subscribe', 'subscription', 'recurring', 'service', 'billing', 'monthly', 'auto-renew'],
      de: ['abonnieren', 'abonnement', 'wiederkehrend', 'dienstleistung', 'monatlich', 'automatisch verlängern'],
    },
    useCases: {
      en: [
        'Subscribe a customer to a monthly support service with auto-renewal',
        'Set up recurring billing for a contact on a team service',
        'Create a subscription plan for ongoing service delivery',
      ],
      de: [
        'Einen Kunden für einen monatlichen Support-Service mit automatischer Verlängerung anmelden',
        'Wiederkehrende Zahlungen für einen Kontakt auf einen Team-Service einrichten',
        'Ein Abonnement für wiederkehrende Dienstleistungen erstellen',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'What happens after the initial subscription order?', answer: 'The subscription renews automatically each month. A new pending order with invoice is created and the customer pays via the payment link.' },
        { question: 'Can I cancel a subscription?', answer: 'Yes, use the Cancel Subscription action. Future renewals are stopped. Existing unpaid orders remain valid.' },
      ],
      de: [
        { question: 'Was passiert nach der ersten Bestellung?', answer: 'Das Abonnement verlängert sich automatisch jeden Monat. Eine neue Bestellung mit Rechnung wird erstellt und der Kunde bezahlt über den Zahlungslink.' },
        { question: 'Kann ich ein Abonnement kündigen?', answer: 'Ja, nutze die Aktion "Abonnement kündigen". Zukünftige Verlängerungen werden gestoppt. Bestehende unbezahlte Bestellungen bleiben gültig.' },
      ],
    },
  },
  'service-subscribe-cancel': {
    keywords: {
      en: ['cancel', 'subscription', 'unsubscribe', 'stop', 'service', 'recurring'],
      de: ['kündigen', 'abonnement', 'abmelden', 'stoppen', 'dienstleistung', 'wiederkehrend'],
    },
    useCases: {
      en: [
        'Cancel a customer subscription when they request to stop',
        'End recurring billing for a service that is no longer needed',
        'Stop auto-renewal of a monthly service plan',
      ],
      de: [
        'Ein Kunden-Abonnement auf Wunsch kündigen',
        'Wiederkehrende Zahlungen für einen nicht mehr benötigten Service beenden',
        'Die automatische Verlängerung eines monatlichen Serviceplans stoppen',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does canceling affect already paid orders?', answer: 'No, only future renewals are stopped. Already paid orders and invoices remain valid.' },
        { question: 'Can I reactivate a canceled subscription?', answer: 'Not yet — you would need to create a new subscription via the Subscribe to Service action.' },
      ],
      de: [
        { question: 'Hat die Kündigung Auswirkungen auf bereits bezahlte Bestellungen?', answer: 'Nein, nur zukünftige Verlängerungen werden gestoppt. Bereits bezahlte Bestellungen und Rechnungen bleiben gültig.' },
        { question: 'Kann ich ein gekündigtes Abo reaktivieren?', answer: 'Noch nicht — du müsstest ein neues Abonnement über die Aktion "Service abonnieren" erstellen.' },
      ],
    },
  },

  'product-variation-create': {
    keywords: {
      en: ['add variation', 'volume pricing', 'price tier', 'bulk discount', 'product SKU', 'pricing tier', 'variation stock', 'barcode', 'EAN', 'GTIN', 'UPC'],
      de: ['Variante hinzufügen', 'Mengenrabatt', 'Preisstaffel', 'Staffelpreis', 'Produkt-SKU', 'Preisstufe', 'Variantenbestand', 'Barcode', 'EAN', 'GTIN', 'UPC'],
    },
    useCases: {
      en: [
        'Add a "10-49 cards" volume pricing tier to a business card product',
        'Set up bulk discount tiers: €8 for 1-9, €4 for 10-49, €3 for 50-99',
        'Create a wholesale tier with custom pricing for orders above 100 units',
        'Add a variation with its own stock level so it can be ordered online',
      ],
      de: [
        'Eine "10-49 Karten" Mengenrabatt-Stufe zu einem Visitenkartenprodukt hinzufügen',
        'Staffelpreise einrichten: €8 für 1-9, €4 für 10-49, €3 für 50-99',
        'Eine Großhandelsstufe mit individuellem Preis für Bestellungen über 100 Stück erstellen',
        'Eine Variante mit eigenem Lagerbestand hinzufügen, damit sie online bestellbar ist',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I add multiple variations at once?', answer: 'This warp adds one variation at a time. For multiple tiers, call it once per variation.' },
        { question: 'What is a volume variation?', answer: 'A volume variation sets a different price per unit based on the quantity ordered. For example, €8/card for 1-9 cards and €4/card for 10-49 cards.' },
        { question: 'Can a variation have its own stock level?', answer: 'Yes. Pass stock when creating the variation to set how many units are available for ordering.' },
        { question: 'Can I add a barcode to a variation?', answer: 'Yes. Pass barcode (EAN/GTIN/UPC or your own shop code, max 64 characters) when creating the variation. It must be unique per team and enables scanning and cross-system lookup.' },
      ],
      de: [
        { question: 'Kann ich mehrere Varianten auf einmal hinzufügen?', answer: 'Dieser Warp fügt eine Variante auf einmal hinzu. Für mehrere Stufen rufe ihn pro Variante auf.' },
        { question: 'Was ist eine Mengenvariante?', answer: 'Eine Mengenvariante setzt einen anderen Preis pro Einheit basierend auf der bestellten Menge. Zum Beispiel €8/Karte für 1-9 Karten und €4/Karte für 10-49 Karten.' },
        { question: 'Kann eine Variante einen eigenen Lagerbestand haben?', answer: 'Ja. Übergib stock beim Erstellen der Variante, um festzulegen, wie viele Stück bestellbar sind.' },
        { question: 'Kann ich einer Variante einen Barcode geben?', answer: 'Ja. Übergib barcode (EAN/GTIN/UPC oder dein eigener Shop-Code, max. 64 Zeichen) beim Erstellen der Variante. Er muss pro Team eindeutig sein und ermöglicht Scannen sowie den Abgleich zwischen Systemen.' },
      ],
    },
  },
  'product-variation-update': {
    keywords: {
      en: ['update variation', 'change price', 'variation stock', 'restock variation', 'hide variation', 'variation visibility', 'variation barcode', 'EAN', 'GTIN', 'UPC'],
      de: ['Variante aktualisieren', 'Preis ändern', 'Variantenbestand', 'Variante nachfüllen', 'Variante ausblenden', 'Varianten-Sichtbarkeit', 'Varianten-Barcode', 'EAN', 'GTIN', 'UPC'],
    },
    useCases: {
      en: [
        'Change the price of an existing product variation',
        'Restock a variation by setting a new stock level',
        'Deactivate or hide a variation that is temporarily unavailable',
      ],
      de: [
        'Den Preis einer bestehenden Produktvariante ändern',
        'Eine Variante nachfüllen, indem ein neuer Lagerbestand gesetzt wird',
        'Eine vorübergehend nicht verfügbare Variante deaktivieren oder ausblenden',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does this change fields I do not pass?', answer: 'No. Only the fields you provide are changed, so you can update just the price or just the stock.' },
        { question: 'How is the price formatted?', answer: 'Price is in cents, so 100 means €1.' },
        { question: 'Can I change a barcode?', answer: 'Yes. Pass a new barcode (EAN/GTIN/UPC or your own shop code, max 64 characters) to replace it, omit it to keep the current barcode, or pass null to remove it.' },
      ],
      de: [
        { question: 'Werden Felder geändert, die ich nicht übergebe?', answer: 'Nein. Nur die angegebenen Felder werden geändert, du kannst also nur den Preis oder nur den Bestand aktualisieren.' },
        { question: 'Wie wird der Preis angegeben?', answer: 'Der Preis ist in Cent, 100 bedeutet also 1 €.' },
        { question: 'Kann ich einen Barcode ändern?', answer: 'Ja. Übergib einen neuen Barcode (EAN/GTIN/UPC oder dein eigener Shop-Code, max. 64 Zeichen), um ihn zu ersetzen, oder lass ihn weg, um den aktuellen zu behalten. Übergib null, um ihn zu entfernen.' },
      ],
    },
  },
  'product-variation-external-reference-create': {
    keywords: {
      en: ['link variation external article', 'external reference product', 'POS article ID', 'ERP item number', 'marketplace listing ID', 'supplier article number', 'product variation reference'],
      de: ['Variante extern verknüpfen', 'externe Referenz Produkt', 'POS Artikelnummer', 'ERP Artikelnummer', 'Marktplatz Artikel-ID', 'Lieferanten-Artikelnummer', 'Produktvarianten-Referenz'],
    },
    useCases: {
      en: [
        'Connect a variation to the article number used at the till so scanned items resolve correctly',
        'Map shop variations to their ERP item numbers for inventory sync',
        'Store a marketplace listing ID on a variation so orders can be matched',
        'Record a supplier article number so you reorder the right variation',
      ],
      de: [
        'Eine Variante mit der Artikelnummer an der Kasse verknüpfen, damit gescannte Artikel korrekt zugeordnet werden',
        'Shop-Varianten ihren ERP-Artikelnummern zuordnen, um den Lagerbestand abzugleichen',
        'Eine Marktplatz-Listing-ID an einer Variante hinterlegen, damit Bestellungen zugeordnet werden können',
        'Eine Lieferanten-Artikelnummer festhalten, um die richtige Variante nachzubestellen',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Which sources are supported?', answer: 'pos (till/POS), erp, marketplace, supplier, and other.' },
        { question: 'Can I link more than one external ID?', answer: 'Yes. A variation can have several references, for example a POS number and an ERP number. Each external ID can only be linked once per team and source.' },
        { question: 'Does the external ID replace my SKU?', answer: 'No. The SKU stays as it is; the external reference adds a mapping to the other system.' },
      ],
      de: [
        { question: 'Welche Quellen werden unterstützt?', answer: 'pos (Kasse/POS), erp, marketplace, supplier und other.' },
        { question: 'Kann ich mehr als eine externe ID verknüpfen?', answer: 'Ja. Eine Variante kann mehrere Referenzen haben, zum Beispiel eine POS-Nummer und eine ERP-Nummer. Jede externe ID kann pro Team und Quelle nur einmal verknüpft werden.' },
        { question: 'Ersetzt die externe ID meine SKU?', answer: 'Nein. Die SKU bleibt unverändert; die externe Referenz ergänzt die Zuordnung zum anderen System.' },
      ],
    },
  },
  'product-variation-external-reference-update': {
    keywords: {
      en: ['update external reference', 'change POS article ID', 'fix ERP item number', 'edit marketplace listing', 'relink variation article'],
      de: ['externe Referenz aktualisieren', 'POS Artikelnummer ändern', 'ERP Artikelnummer korrigieren', 'Marktplatz-Listing bearbeiten', 'Varianten-Artikel neu verknüpfen'],
    },
    useCases: {
      en: [
        'Correct an external article number that was entered with a typo',
        'Move a variation reference to a new POS or ERP system',
        'Update a supplier item number when the supplier changes it',
      ],
      de: [
        'Eine externe Artikelnummer korrigieren, die mit einem Tippfehler erfasst wurde',
        'Eine Varianten-Referenz auf ein neues POS- oder ERP-System umstellen',
        'Eine Lieferanten-Artikelnummer aktualisieren, wenn der Lieferant sie ändert',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I change only the external ID?', answer: 'Yes. Omit the source and only the external article ID is updated.' },
        { question: 'Can I move a reference to another system type?', answer: 'Yes. Pass a new source; it must still be unique per team per source.' },
        { question: 'Does updating a reference affect the variation?', answer: 'No. Only the link to the outside system changes; the variation, SKU, and price stay the same.' },
      ],
      de: [
        { question: 'Kann ich nur die externe ID ändern?', answer: 'Ja. Lass die Quelle weg und nur die externe Artikel-ID wird aktualisiert.' },
        { question: 'Kann ich eine Referenz auf einen anderen Systemtyp umstellen?', answer: 'Ja. Übergib eine neue Quelle; sie muss weiterhin pro Team und Quelle eindeutig sein.' },
        { question: 'Wirkt sich das Aktualisieren einer Referenz auf die Variante aus?', answer: 'Nein. Nur die Verknüpfung zum externen System ändert sich; Variante, SKU und Preis bleiben gleich.' },
      ],
    },
  },
  'product-variation-external-reference-delete': {
    keywords: {
      en: ['delete external reference', 'unlink variation article', 'remove POS article ID', 'remove ERP item number', 'clean up variation reference'],
      de: ['externe Referenz löschen', 'Varianten-Artikel entknüpfen', 'POS Artikelnummer entfernen', 'ERP Artikelnummer entfernen', 'Varianten-Referenz bereinigen'],
    },
    useCases: {
      en: [
        'Remove a supplier article number that is no longer valid',
        'Clean up a reference that was linked to the wrong variation',
        'Unlink an old marketplace listing before adding the current one',
      ],
      de: [
        'Eine Lieferanten-Artikelnummer entfernen, die nicht mehr gilt',
        'Eine Referenz bereinigen, die mit der falschen Variante verknüpft wurde',
        'Ein altes Marktplatz-Listing entknüpfen, bevor du das aktuelle hinzufügst',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does deleting a reference delete the variation?', answer: 'No. Only the link to the outside system is removed; the variation stays untouched.' },
        { question: 'Can I add the reference again later?', answer: 'Yes. Once removed, the same source and external ID can be linked again.' },
      ],
      de: [
        { question: 'Löscht das Entfernen einer Referenz auch die Variante?', answer: 'Nein. Nur die Verknüpfung zum externen System wird entfernt; die Variante bleibt unverändert.' },
        { question: 'Kann ich die Referenz später wieder hinzufügen?', answer: 'Ja. Nach dem Entfernen können dieselbe Quelle und externe ID erneut verknüpft werden.' },
      ],
    },
  },
  'product-variation-lookup': {
    keywords: {
      en: ['find product by barcode', 'barcode lookup', 'scan product code', 'EAN lookup', 'GTIN search', 'UPC lookup', 'find variation by article ID', 'POS article lookup'],
      de: ['Produkt per Barcode finden', 'Barcode-Suche', 'Produktcode scannen', 'EAN Suche', 'GTIN Suche', 'UPC Suche', 'Variante per Artikelnummer finden', 'POS-Artikel suchen'],
    },
    useCases: {
      en: [
        'Scan a barcode at the counter to find the matching variation and price',
        'Look up a variation by its ERP or supplier article number',
        'Reconcile a marketplace listing with the right shop variation',
        'Check stock and price for a scanned EAN or UPC',
      ],
      de: [
        'Einen Barcode an der Kasse scannen, um die passende Variante und den Preis zu finden',
        'Eine Variante über ihre ERP- oder Lieferanten-Artikelnummer nachschlagen',
        'Ein Marktplatz-Listing der richtigen Shop-Variante zuordnen',
        'Bestand und Preis für eine gescannte EAN oder UPC prüfen',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'What is searched first?', answer: 'Source plus external ID is matched first, then the barcode.' },
        { question: 'What happens when nothing matches?', answer: 'No variation is returned, so you can fall back to searching by name or SKU.' },
        { question: 'Which fields come back?', answer: 'The variation ID, SKU, name, barcode, price, stock, product slug and name, and its external references.' },
      ],
      de: [
        { question: 'Was wird zuerst gesucht?', answer: 'Zuerst wird Quelle plus externe ID abgeglichen, danach der Barcode.' },
        { question: 'Was passiert, wenn nichts passt?', answer: 'Es wird keine Variante zurückgegeben, du kannst dann auf die Suche nach Name oder SKU ausweichen.' },
        { question: 'Welche Felder kommen zurück?', answer: 'Varianten-ID, SKU, Name, Barcode, Preis, Bestand, Produkt-Slug und -Name sowie die externen Referenzen.' },
      ],
    },
  },
  'product-list': {
    keywords: {
      en: ['list products', 'view products', 'product catalog', 'shop catalog', 'inactive products', 'private products'],
      de: ['Produkte anzeigen', 'Produktkatalog', 'Shop-Katalog', 'inaktive Produkte', 'private Produkte'],
    },
    useCases: {
      en: [
        'View all products in your team catalog, including private and inactive',
        'Find a product ID or slug to use in orders and invoices',
        'Find obsolete duplicate products to delete',
      ],
      de: [
        'Alle Produkte im Team-Katalog anzeigen, inklusive privat und inaktiv',
        'Eine Produkt-ID oder einen Slug für Bestellungen und Rechnungen finden',
        'Veraltete doppelte Produkte zum Löschen finden',
      ],
    },
    category: 'commerce',
  },
  'product-create': {
    keywords: {
      en: ['create product', 'add product', 'new item', 'shop product', 'sell online', 'product catalog', 'product stock', 'nutrition facts', 'ingredients'],
      de: ['Produkt erstellen', 'Produkt hinzufügen', 'neuer Artikel', 'Shop-Produkt', 'online verkaufen', 'Produktkatalog', 'Lagerbestand', 'Nährwerte', 'Zutaten'],
    },
    useCases: {
      en: ['Add a new product with a price to your shop catalog', 'Create a product with variations and volume pricing tiers', 'Create a product with nutrition or ingredient detail sections'],
      de: ['Ein neues Produkt mit Preis zum Shop-Katalog hinzufügen', 'Ein Produkt mit Varianten und Mengenrabatt-Stufen erstellen', 'Ein Produkt mit Nährwert- oder Zutaten-Abschnitten anlegen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'What do I need to create a product?', answer: 'A name and a price in cents. Unit, tags, description, and details are optional.' },
        { question: 'Can I add volume pricing?', answer: 'Yes. Add variations with different SKUs and prices for bulk or volume tiers.' },
        { question: 'How do I add nutrition or specs?', answer: 'Pass meta.details as sections with kind kv (label/value rows) or text (a block).' },
      ],
      de: [
        { question: 'Was brauche ich, um ein Produkt zu erstellen?', answer: 'Einen Namen und einen Preis in Cent. Einheit, Tags, Beschreibung und Details sind optional.' },
        { question: 'Kann ich Mengenrabatte anlegen?', answer: 'Ja. Füge Varianten mit unterschiedlichen SKUs und Preisen für Mengenstufen hinzu.' },
        { question: 'Wie füge ich Nährwerte oder Specs hinzu?', answer: 'Übergib meta.details als Abschnitte mit kind kv (Label/Wert-Zeilen) oder text (Textblock).' },
      ],
    },
  },
  'update-create': {
    keywords: {
      en: ['post update', 'create deal', 'publish event', 'business news', 'article', 'job', 'local announcement'],
      de: ['Update veröffentlichen', 'Angebot erstellen', 'Event veröffentlichen', 'Betriebsnews', 'Artikel', 'Job', 'lokale Ankündigung'],
    },
    useCases: {
      en: ['Publish a limited-time offer for customers', 'Announce an upcoming event on a business profile', 'Post a longer article or local news to connected directories', 'Publish an open position for the team'],
      de: ['Ein zeitlich begrenztes Angebot für Kunden veröffentlichen', 'Ein bevorstehendes Event im Betriebsprofil ankündigen', 'Einen längeren Artikel oder lokale News in verbundenen Verzeichnissen posten', 'Eine offene Stelle für das Team veröffentlichen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I publish deals, events, news, articles, and jobs?', answer: 'Yes. Use deal for offers, event for happenings, news for short announcements, article for longer posts, and job for open positions.' },
        { question: 'Can an update be scheduled?', answer: 'Yes. Add startsAt and endsAt to control when the update is active.' },
      ],
      de: [
        { question: 'Kann ich Angebote, Events, News, Artikel und Jobs veröffentlichen?', answer: 'Ja. Nutze deal für Angebote, event für Veranstaltungen, news für kurze Ankündigungen, article für längere Beiträge und job für offene Stellen.' },
        { question: 'Kann ein Update geplant werden?', answer: 'Ja. Mit startsAt und endsAt steuerst du, wann das Update aktiv ist.' },
      ],
    },
  },
  'update-list': {
    keywords: {
      en: ['list updates', 'view deals', 'view events', 'business announcements', 'active updates', 'articles', 'jobs'],
      de: ['Updates anzeigen', 'Angebote anzeigen', 'Events anzeigen', 'Betriebsankündigungen', 'aktive Updates', 'Artikel', 'Jobs'],
    },
    useCases: {
      en: ['Check currently active customer announcements', 'Filter updates by deal, event, news, article, or job type', 'Review published content before editing it'],
      de: ['Aktive Kundenankündigungen prüfen', 'Updates nach Angebot, Event, News, Artikel oder Job filtern', 'Veröffentlichte Inhalte vor dem Bearbeiten prüfen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I filter updates by type?', answer: 'Yes. Filter by deal, event, news, article, or job.' },
        { question: 'Does this show only visible updates?', answer: 'By default active updates are shown, but you can adjust the active and status filters.' },
      ],
      de: [
        { question: 'Kann ich Updates nach Typ filtern?', answer: 'Ja. Filtere nach deal, event, news, article oder job.' },
        { question: 'Zeigt diese Aktion nur sichtbare Updates?', answer: 'Standardmäßig werden aktive Updates angezeigt, du kannst active und status aber anpassen.' },
      ],
    },
  },
  'update-update': {
    keywords: {
      en: ['edit update', 'update deal', 'edit event', 'change business news', 'edit article', 'edit job', 'announcement status'],
      de: ['Update bearbeiten', 'Angebot bearbeiten', 'Event bearbeiten', 'Betriebsnews ändern', 'Artikel bearbeiten', 'Job bearbeiten', 'Ankündigungsstatus'],
    },
    useCases: {
      en: ['Change the dates of an event announcement', 'Archive an expired deal', 'Correct the title or link of a news or article post', 'Update the application window of a job'],
      de: ['Den Zeitraum einer Event-Ankündigung ändern', 'Ein abgelaufenes Angebot archivieren', 'Titel oder Link einer News oder eines Artikels korrigieren', 'Das Bewerbungsfenster eines Jobs aktualisieren'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I change the type of an update?', answer: 'Yes. Existing posts can be changed between deal, event, news, article, and job when needed.' },
        { question: 'Can I unpublish an update?', answer: 'Yes. Set its status to draft or archived depending on whether it should be hidden or retired.' },
      ],
      de: [
        { question: 'Kann ich den Typ eines Updates ändern?', answer: 'Ja. Bestehende Beiträge können bei Bedarf zwischen deal, event, news, article und job wechseln.' },
        { question: 'Kann ich ein Update ausblenden?', answer: 'Ja. Setze den Status auf draft oder archived, je nachdem ob es versteckt oder endgültig erledigt ist.' },
      ],
    },
  },
  'update-delete': {
    keywords: {
      en: ['delete update', 'remove deal', 'delete event', 'remove announcement', 'delete business news', 'delete article', 'delete job'],
      de: ['Update löschen', 'Angebot entfernen', 'Event löschen', 'Ankündigung entfernen', 'Betriebsnews löschen', 'Artikel löschen', 'Job löschen'],
    },
    useCases: {
      en: ['Remove an outdated announcement from public feeds', 'Delete a duplicate deal', 'Clean up a canceled event', 'Remove a filled job'],
      de: ['Eine veraltete Ankündigung aus öffentlichen Feeds entfernen', 'Ein doppeltes Angebot löschen', 'Ein abgesagtes Event bereinigen', 'Eine besetzte Stelle entfernen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Should I delete or archive an update?', answer: 'Archive content you may want to keep for history. Delete only when the update should be removed permanently.' },
        { question: 'Do I need the update ID?', answer: 'Yes. If you only know the title, list updates first to find the matching ID.' },
      ],
      de: [
        { question: 'Soll ich ein Update löschen oder archivieren?', answer: 'Archiviere Inhalte, die historisch erhalten bleiben sollen. Lösche nur, wenn das Update dauerhaft entfernt werden soll.' },
        { question: 'Brauche ich die Update-ID?', answer: 'Ja. Wenn du nur den Titel kennst, liste zuerst die Updates, um die passende ID zu finden.' },
      ],
    },
  },
  'update-stats': {
    keywords: {
      en: ['update statistics', 'deal count', 'event count', 'news count', 'article count', 'job count', 'announcement analytics'],
      de: ['Update Statistik', 'Anzahl Angebote', 'Anzahl Events', 'Anzahl News', 'Anzahl Artikel', 'Anzahl Jobs', 'Ankündigungsanalyse'],
    },
    useCases: {
      en: ['Check how many deals are currently managed', 'See event, news, article, and job counts for a business profile', 'Audit customer-facing content coverage'],
      de: ['Prüfen, wie viele Angebote verwaltet werden', 'Event-, News-, Artikel- und Job-Zahlen für ein Betriebsprofil ansehen', 'Kundenrelevante Inhalte auf Vollständigkeit prüfen'],
    },
    category: 'analytics',
    faq: {
      en: [
        { question: 'What counts are included?', answer: 'The stats include deals, events, news, article, and job updates for the team.' },
        { question: 'Can this help audit a business profile?', answer: 'Yes. Use it to see whether a profile has enough current customer-facing content.' },
      ],
      de: [
        { question: 'Welche Zahlen sind enthalten?', answer: 'Die Statistik enthält Angebote, Events, News, Artikel und Jobs des Teams.' },
        { question: 'Hilft das beim Prüfen eines Betriebsprofils?', answer: 'Ja. Damit siehst du, ob ein Profil genug aktuelle kundenrelevante Inhalte hat.' },
      ],
    },
  },
  'campaign-create': {
    keywords: {
      en: ['create campaign', 'marketing campaign', 'email blast', 'sms blast', 'newsletter', 'audience messaging', 'placeholders', 'personalization'],
      de: ['Kampagne erstellen', 'Marketing-Kampagne', 'Newsletter', 'SMS-Versand', 'Zielgruppen-Messaging', 'Platzhalter', 'Personalisierung'],
    },
    useCases: {
      en: ['Create an email campaign for a saved segment of contacts', 'Send a WhatsApp promo to customers tagged as loyal', 'Draft a campaign with {{name}} mapped to contact.name', 'Use AI prompts for personalized offer slots'],
      de: ['Eine E-Mail-Kampagne für ein gespeichertes Segment erstellen', 'WhatsApp-Aktion an treue Kunden senden', 'Eine Kampagne mit {{name}} → contact.name anlegen', 'KI-Prompts für personalisierte Angebots-Slots nutzen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I target specific contacts?', answer: 'Yes. Use a saved segment, tags, or explicit contact IDs to define the audience.' },
        { question: 'Is the campaign sent immediately?', answer: 'No. The campaign is created as a draft — use Send Campaign to start delivery.' },
        { question: 'How do placeholders work?', answer: 'Pass templateParams for static or contact.* values (e.g. {"name":"contact.name"}), and aiParams for AI-filled prompts (requires agentId; not on WhatsApp). Map every {{placeholder}} or it stays empty on send.' },
      ],
      de: [
        { question: 'Kann ich bestimmte Kontakte ansprechen?', answer: 'Ja. Nutze ein gespeichertes Segment, Tags oder konkrete Kontakt-IDs für die Zielgruppe.' },
        { question: 'Wird die Kampagne sofort versendet?', answer: 'Nein. Die Kampagne wird als Entwurf angelegt – zum Versand nutze Kampagne senden.' },
        { question: 'Wie funktionieren Platzhalter?', answer: 'Setze templateParams für statische oder contact.*-Werte (z. B. {"name":"contact.name"}) und aiParams für KI-Prompts (braucht agentId; nicht bei WhatsApp). Jeder {{Platzhalter}} muss gemappt sein, sonst bleibt er beim Versand leer.' },
      ],
    },
  },
  'campaign-send': {
    keywords: {
      en: ['send campaign', 'start campaign', 'launch email', 'deliver messages', 'send newsletter'],
      de: ['Kampagne senden', 'Kampagne starten', 'Newsletter versenden', 'Nachrichten zustellen'],
    },
    useCases: {
      en: ['Start sending a drafted email campaign to its audience', 'Launch a WhatsApp promo campaign you just created'],
      de: ['Den Versand einer entworfenen E-Mail-Kampagne starten', 'Eine gerade erstellte WhatsApp-Aktion starten'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'What happens after I send?', answer: 'Messages are delivered to the campaign audience over time. Only draft (or approved WhatsApp) campaigns can be sent. Optional scheduledAt queues a future send.' },
        { question: 'Can I schedule a send?', answer: 'Yes — pass scheduledAt as an ISO 8601 datetime in the future. Omit it to send immediately.' },
      ],
      de: [
        { question: 'Was passiert nach dem Senden?', answer: 'Die Nachrichten werden nach und nach an die Zielgruppe zugestellt. Nur Entwurfs-Kampagnen (oder freigegebene WhatsApp-Kampagnen) können gesendet werden. Optionales scheduledAt plant einen späteren Versand.' },
        { question: 'Kann ich den Versand planen?', answer: 'Ja — scheduledAt als ISO-8601-Datum in der Zukunft. Weglassen für sofortigen Versand.' },
      ],
    },
  },
  'campaign-audience-preview': {
    keywords: {
      en: ['preview audience', 'campaign recipients', 'who will receive', 'sendable contacts', 'skip reasons'],
      de: ['Zielgruppe prüfen', 'Kampagnen-Empfänger', 'wer erhält', 'sendbare Kontakte', 'Übersprungen'],
    },
    useCases: {
      en: ['Check how many contacts will receive a draft campaign before sending', 'Preview sendable vs skipped for a segment or tag audience'],
      de: ['Vor dem Versand prüfen, wie viele Kontakte eine Entwurfs-Kampagne erhalten', 'Sendbar vs. übersprungen für ein Segment oder Tag-Zielgruppe prüfen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'When should I use this?', answer: 'Call it before send_campaign (or before create) to see total, sendable, and skip reasons such as pending consent or missing channel.' },
        { question: 'Campaign or raw audience?', answer: 'Pass campaignId for an existing campaign, or channel plus segmentId, tags, or contactIds.' },
      ],
      de: [
        { question: 'Wann nutze ich das?', answer: 'Vor send_campaign (oder vor dem Erstellen), um total, sendable und Skip-Gründe wie ausstehende Einwilligung oder fehlenden Kanal zu sehen.' },
        { question: 'Kampagne oder Roh-Zielgruppe?', answer: 'campaignId für eine bestehende Kampagne, oder channel plus segmentId, tags oder contactIds.' },
      ],
    },
  },

  'campaign-send-contact': {
    keywords: {
      en: ['send campaign to contact', 'send email to contact', 'form follow-up email', 'send one email'],
      de: ['Kampagne an Kontakt senden', 'E-Mail an Kontakt senden', 'Formular-Follow-up', 'Einzel-E-Mail senden'],
    },
    useCases: {
      en: ['Send a welcome campaign to a new form submitter', 'Send a delayed follow-up email to a single contact'],
      de: ['Eine Willkommens-Kampagne an einen neuen Formular-Einsender senden', 'Eine verzögerte Follow-up-E-Mail an einen einzelnen Kontakt senden'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I delay the send?', answer: 'Yes. Pass a delay like "2h" or "3d" and the campaign goes out after that time.' },
        { question: 'Does this create a contact?', answer: 'Yes. The contact is created or updated from the email address if it does not exist yet.' },
      ],
      de: [
        { question: 'Kann ich den Versand verzögern?', answer: 'Ja. Gib eine Verzögerung wie "2h" oder "3d" an, die Kampagne geht dann später raus.' },
        { question: 'Wird ein Kontakt angelegt?', answer: 'Ja. Der Kontakt wird aus der E-Mail-Adresse angelegt oder aktualisiert, falls er noch nicht existiert.' },
      ],
    },
  },
  'campaign-delete': {
    keywords: {
      en: ['delete campaign', 'remove campaign', 'cancel campaign', 'clean up campaigns'],
      de: ['Kampagne löschen', 'Kampagne entfernen', 'Kampagnen bereinigen'],
    },
    useCases: {
      en: ['Remove a campaign you no longer need', 'Clean up unused draft campaigns'],
      de: ['Eine nicht mehr benötigte Kampagne entfernen', 'Ungenutzte Entwurfs-Kampagnen aufräumen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I delete a campaign that is sending?', answer: 'No. Only campaigns that are not currently sending can be deleted.' },
      ],
      de: [
        { question: 'Kann ich eine laufende Kampagne löschen?', answer: 'Nein. Nur Kampagnen, die gerade nicht versenden, können gelöscht werden.' },
      ],
    },
  },
  'segment-create': {
    keywords: {
      en: ['create segment', 'audience segment', 'filter contacts', 'contact list', 'build audience'],
      de: ['Segment erstellen', 'Zielgruppe erstellen', 'Kontakte filtern', 'Audience aufbauen'],
    },
    useCases: {
      en: ['Build a reusable audience of contacts with a specific tag', 'Create a segment of contacts with an email address for campaigns', 'Save a filter for contacts created after a date'],
      de: ['Eine wiederverwendbare Zielgruppe mit einem bestimmten Tag aufbauen', 'Ein Segment mit E-Mail-Adresse für Kampagnen erstellen', 'Einen Filter für Kontakte nach einem Datum speichern'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'What conditions can I use?', answer: 'Tag, has email, has phone, created before/after a date, and email contains.' },
        { question: 'Do all conditions need to match?', answer: 'Yes. Contacts must satisfy every condition to be included in the segment.' },
      ],
      de: [
        { question: 'Welche Bedingungen gibt es?', answer: 'Tag, hat E-Mail, hat Telefon, erstellt vor/nach einem Datum und E-Mail enthält.' },
        { question: 'Müssen alle Bedingungen zutreffen?', answer: 'Ja. Kontakte müssen jede Bedingung erfüllen, um ins Segment zu kommen.' },
      ],
    },
  },
  'segment-delete': {
    keywords: {
      en: ['delete segment', 'remove segment', 'delete audience', 'clean up segments'],
      de: ['Segment löschen', 'Zielgruppe löschen', 'Segmente bereinigen'],
    },
    useCases: {
      en: ['Remove a saved audience you no longer use', 'Clean up duplicate segments'],
      de: ['Eine nicht mehr genutzte Zielgruppe entfernen', 'Doppelte Segmente aufräumen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I delete a segment used by a campaign?', answer: 'No. Segments referenced by a campaign must be removed from that campaign first.' },
      ],
      de: [
        { question: 'Kann ich ein von einer Kampagne genutztes Segment löschen?', answer: 'Nein. Zuerst muss das Segment aus der Kampagne entfernt werden.' },
      ],
    },
  },
  'product-update': {
    keywords: {
      en: ['update product', 'edit product', 'change product price', 'product settings', 'product visibility', 'nutrition facts', 'product details'],
      de: ['Produkt aktualisieren', 'Produkt bearbeiten', 'Produktpreis ändern', 'Produkt-Sichtbarkeit', 'Nährwerte', 'Produktdetails'],
    },
    useCases: {
      en: ['Change the name or description of a shop product', 'Add or update nutrition, ingredients, or spec sections', 'Toggle whether a product is publicly visible'],
      de: ['Name oder Beschreibung eines Shop-Produkts ändern', 'Nährwerte, Zutaten oder Spec-Abschnitte setzen', 'Sichtbarkeit eines Produkts umschalten'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'What can I update?', answer: 'Name, unit, tags, description, structured details, active state, virtual, and public visibility.' },
        { question: 'Do I need to provide all fields?', answer: 'No. Only the fields you provide are changed.' },
        { question: 'How do I clear detail sections?', answer: 'Pass meta.details as an empty array [].' },
      ],
      de: [
        { question: 'Was kann ich aktualisieren?', answer: 'Name, Einheit, Tags, Beschreibung, strukturierte Details, Aktiv-Status, virtuell und Sichtbarkeit.' },
        { question: 'Muss ich alle Felder angeben?', answer: 'Nein. Nur die angegebenen Felder werden geändert.' },
        { question: 'Wie leere ich Detail-Abschnitte?', answer: 'Übergib meta.details als leeres Array [].' },
      ],
    },
  },
  'product-delete': {
    keywords: {
      en: ['delete product', 'remove product', 'delete item', 'remove from catalog'],
      de: ['Produkt löschen', 'Produkt entfernen', 'Artikel löschen', 'Aus Katalog entfernen'],
    },
    useCases: {
      en: ['Remove a product no longer sold', 'Clean up the shop catalog'],
      de: ['Ein nicht mehr verkauftes Produkt entfernen', 'Den Shop-Katalog bereinigen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I undo a product deletion?', answer: 'No. Deletion is permanent.' },
      ],
      de: [
        { question: 'Kann ich das Löschen rückgängig machen?', answer: 'Nein. Das Löschen ist endgültig.' },
      ],
    },
  },
  'order-delete': {
    keywords: {
      en: ['delete order', 'delete quote', 'remove order', 'cancel order', 'clean up orders'],
      de: ['Bestellung löschen', 'Angebot löschen', 'Bestellung entfernen', 'Bestellungen bereinigen'],
    },
    useCases: {
      en: ['Remove an incorrect order or quote', 'Clean up test orders'],
      de: ['Eine fehlerhafte Bestellung oder ein falsches Angebot entfernen', 'Test-Bestellungen aufräumen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I undo an order deletion?', answer: 'No. Deletion is permanent.' },
      ],
      de: [
        { question: 'Kann ich das Löschen rückgängig machen?', answer: 'Nein. Das Löschen ist endgültig.' },
      ],
    },
  },
  'coupon-create': {
    keywords: {
      en: ['create coupon', 'discount code', 'promo code', 'coupon code', 'create discount'],
      de: ['Gutschein erstellen', 'Rabattcode', 'Promo-Code', 'Gutscheincode', 'Rabatt erstellen'],
    },
    useCases: {
      en: ['Create a percentage discount code for a sale', 'Create a fixed-amount coupon for loyal customers', 'Set a coupon with a minimum order value and expiry'],
      de: ['Einen Prozent-Rabattcode für einen Sale erstellen', 'Einen Festbetrag-Gutschein für treue Kunden anlegen', 'Einen Gutschein mit Mindestbestellwert und Ablaufdatum erstellen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I combine percent and amount?', answer: 'No. Provide either a percentage or a fixed amount, not both.' },
      ],
      de: [
        { question: 'Kann ich Prozent und Betrag kombinieren?', answer: 'Nein. Gib entweder einen Prozentsatz oder einen Festbetrag an.' },
      ],
    },
  },
  'coupon-update': {
    keywords: {
      en: ['update coupon', 'edit coupon', 'change discount', 'coupon settings'],
      de: ['Gutschein aktualisieren', 'Gutschein bearbeiten', 'Rabatt ändern', 'Gutschein-Einstellungen'],
    },
    useCases: {
      en: ['Change the discount percentage of a coupon', 'Extend a coupon expiry date', 'Increase how many times a coupon can be used'],
      de: ['Den Rabattsatz eines Gutscheins ändern', 'Das Ablaufdatum eines Gutscheins verlängern', 'Die Nutzungsanzahl eines Gutscheins erhöhen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Do I need to provide all fields?', answer: 'No. Only the fields you provide are changed.' },
      ],
      de: [
        { question: 'Muss ich alle Felder angeben?', answer: 'Nein. Nur die angegebenen Felder werden geändert.' },
      ],
    },
  },
  'coupon-delete': {
    keywords: {
      en: ['delete coupon', 'remove coupon', 'delete discount', 'remove promo code'],
      de: ['Gutschein löschen', 'Gutschein entfernen', 'Rabattcode löschen'],
    },
    useCases: {
      en: ['Remove an expired discount coupon', 'Clean up unused promo codes'],
      de: ['Einen abgelaufenen Rabatt-Gutschein entfernen', 'Ungenutzte Promo-Codes aufräumen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I undo a coupon deletion?', answer: 'No. Deletion is permanent.' },
      ],
      de: [
        { question: 'Kann ich das Löschen rückgängig machen?', answer: 'Nein. Das Löschen ist endgültig.' },
      ],
    },
  },
  'coupon-code-issue': {
    keywords: {
      en: ['issue voucher', 'issue voucher code', 'gift card code', 'create voucher code', 'gift voucher', 'issue discount code', 'birthday coupon code'],
      de: ['Gutschein ausgeben', 'Gutschein-Code ausgeben', 'Geschenkkarte Code', 'Gutschein-Code erstellen', 'Geschenkgutschein', 'Rabattcode ausgeben', 'Geburtstagsgutschein'],
    },
    useCases: {
      en: ['Issue a gift-voucher code after a customer pays on site', 'Create several voucher codes for a promotion', 'Email a voucher code to a recipient', 'Give each birthday contact a unique discount code that expires after a set time'],
      de: ['Einen Gutschein-Code ausgeben, nachdem der Kunde vor Ort bezahlt hat', 'Mehrere Gutschein-Codes für eine Aktion erstellen', 'Einen Gutschein-Code per E-Mail an einen Empfänger senden', 'Jedem Geburtstagskontakt einen eindeutigen Rabattcode mit zeitlicher Gültigkeit ausgeben'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Are codes generated automatically?', answer: 'Yes. The server generates unique VCH-XXXX-XXXX voucher codes and coupon-specific discount codes.' },
        { question: 'Can I set when issued codes expire?', answer: 'Yes. Pass expiresAt for an exact ISO timestamp with timezone or validForMinutes for a duration from issue; do not combine them, and the parent coupon expiry still caps the result.' },
      ],
      de: [
        { question: 'Werden die Codes automatisch erzeugt?', answer: 'Ja. Der Server erzeugt eindeutige VCH-XXXX-XXXX Gutschein-Codes und coupon-spezifische Rabattcodes.' },
        { question: 'Kann ich das Ablaufdatum ausgegebener Codes festlegen?', answer: 'Ja. Gib expiresAt als exakten ISO-Zeitstempel mit Zeitzone oder validForMinutes als Dauer ab Ausgabe an; nicht kombinieren – das Ablaufdatum des übergeordneten Coupons begrenzt das Ergebnis weiterhin.' },
      ],
    },
  },
  'coupon-code-list': {
    keywords: {
      en: ['list voucher codes', 'issued vouchers', 'voucher balances', 'gift card codes'],
      de: ['Gutschein-Codes auflisten', 'ausgegebene Gutscheine', 'Gutschein-Guthaben', 'Geschenkkarten-Codes'],
    },
    useCases: {
      en: ['See which voucher codes were issued', 'Check remaining voucher balances', 'Find an issued voucher by code'],
      de: ['Sehen, welche Gutschein-Codes ausgegeben wurden', 'Verbleibende Gutschein-Guthaben prüfen', 'Einen ausgegebenen Gutschein anhand des Codes finden'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I filter by status?', answer: 'The list is paginated; use the code lookup to inspect one voucher.' },
      ],
      de: [
        { question: 'Kann ich nach Status filtern?', answer: 'Die Liste ist paginiert; nutze die Code-Prüfung, um einen Gutschein anzusehen.' },
      ],
    },
  },
  'coupon-code-get': {
    keywords: {
      en: ['check voucher', 'voucher balance', 'voucher status', 'lookup voucher code'],
      de: ['Gutschein prüfen', 'Gutschein-Guthaben', 'Gutschein-Status', 'Gutschein-Code prüfen'],
    },
    useCases: {
      en: ['Check a voucher balance before redeeming', 'Verify whether a voucher is still valid', 'Look up the coupon behind a voucher code'],
      de: ['Das Guthaben eines Gutscheins vor dem Einlösen prüfen', 'Prüfen, ob ein Gutschein noch gültig ist', 'Den Gutschein hinter einem Code nachschlagen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does this redeem the voucher?', answer: 'No. It only reads the voucher.' },
      ],
      de: [
        { question: 'Wird der Gutschein dabei eingelöst?', answer: 'Nein. Er wird nur gelesen.' },
      ],
    },
  },
  'coupon-code-redeem': {
    keywords: {
      en: ['redeem voucher', 'use voucher code', 'redeem gift card', 'partial voucher redemption'],
      de: ['Gutschein einlösen', 'Gutschein-Code verwenden', 'Geschenkkarte einlösen', 'Gutschein teilweise einlösen'],
    },
    useCases: {
      en: ['Redeem the full value of a voucher', 'Use part of a voucher balance', 'Link a voucher redemption to an order or appointment'],
      de: ['Den vollen Wert eines Gutscheins einlösen', 'Einen Teil des Gutschein-Guthabens verwenden', 'Eine Gutschein-Einlösung mit einer Bestellung oder einem Termin verknüpfen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I redeem part of a voucher?', answer: 'Yes. Provide amount in cents and the remaining balance stays on the code.' },
      ],
      de: [
        { question: 'Kann ich einen Gutschein teilweise einlösen?', answer: 'Ja. Gib den Betrag in Cent an; das restliche Guthaben bleibt am Code.' },
      ],
    },
  },
  'coupon-code-void': {
    keywords: {
      en: ['void voucher', 'cancel voucher code', 'invalidate voucher', 'block voucher'],
      de: ['Gutschein stornieren', 'Gutschein-Code abbrechen', 'Gutschein ungültig machen', 'Gutschein sperren'],
    },
    useCases: {
      en: ['Void a lost or misused voucher code', 'Cancel a voucher after a refund', 'Make a voucher unusable'],
      de: ['Einen verlorenen oder missbrauchten Gutschein-Code stornieren', 'Einen Gutschein nach einer Rückerstattung abbrechen', 'Einen Gutschein unbrauchbar machen'],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can a voided voucher be restored?', answer: 'No. Issue a new code instead.' },
      ],
      de: [
        { question: 'Kann ein stornierter Gutschein wiederhergestellt werden?', answer: 'Nein. Gib stattdessen einen neuen Code aus.' },
      ],
    },
  },
  'private-warp-create': {
    keywords: {
      en: ['create private automation', 'custom action', 'create form', 'submit form', 'build automation'],
      de: ['Private Automation erstellen', 'Benutzerdefinierte Aktion', 'Formular erstellen', 'Formular senden', 'Automation bauen'],
    },
    useCases: {
      en: ['Create a custom action for your team that calls an endpoint', 'Build a customer submission form for your business', 'Turn a form into a reusable automation for your agent'],
      de: ['Eine benutzerdefinierte Aktion für dein Team erstellen, die einen Endpunkt aufruft', 'Ein Kundenformular für deinen Betrieb bauen', 'Ein Formular in eine wiederverwendbare Automation für deinen Agenten verwandeln'],
    },
    category: 'productivity',
    faq: {
      en: [
        { question: 'What can I build with this?', answer: 'A private action for your team that submits data to an endpoint, optionally rendered as a customer form.' },
        { question: 'Can submissions be stored?', answer: 'Yes. Enable store to save submissions in your CRM.' },
      ],
      de: [
        { question: 'Was kann ich damit bauen?', answer: 'Eine private Aktion für dein Team, die Daten an einen Endpunkt sendet – optional als Kundenformular.' },
        { question: 'Können Übermittlungen gespeichert werden?', answer: 'Ja. Aktiviere Speichern, um Übermittlungen in deinem CRM abzulegen.' },
      ],
    },
  },
  'private-warp-delete': {
    keywords: {
      en: ['delete private warp', 'remove custom action', 'delete automation'],
      de: ['Privaten Warp löschen', 'Eigene Aktion entfernen', 'Automation löschen'],
    },
    useCases: {
      en: ['Permanently remove a custom action that is no longer used', 'Clean up a private warp after its workflow is replaced'],
      de: ['Eine nicht mehr genutzte eigene Aktion dauerhaft entfernen', 'Einen privaten Warp nach dem Austausch eines Workflows bereinigen'],
    },
    category: 'productivity',
    faq: {
      en: [{ question: 'Can I undo a deletion?', answer: 'No. Deleting a private warp is permanent and also removes its linked smart link.' }],
      de: [{ question: 'Kann ich das Löschen rückgängig machen?', answer: 'Nein. Das Löschen eines privaten Warps ist endgültig und entfernt auch seinen verknüpften Smart-Link.' }],
    },
  },
  'artifact-create': {
    keywords: {
      en: ['create artifact', 'delivery artifact', 'client delivery', 'project update', 'demo link'],
      de: ['Artefakt erstellen', 'Lieferung', 'Client-Lieferung', 'Projekt-Update', 'Demo-Link'],
    },
    useCases: {
      en: ['Register a finished demo or document URL for a client', 'Attach an agreement or project update to a contact before sending'],
      de: ['Eine fertige Demo- oder Dokument-URL für einen Kunden registrieren', 'Eine Vereinbarung oder ein Projekt-Update vor dem Versand an einen Kontakt hängen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Is this the same as an Update?', answer: 'No. Updates are public feed posts. Artifacts are client deliverables meant to be sent to a contact.' },
        { question: 'Can I attach an order?', answer: 'Yes. Pass orderId when the artifact belongs to a quote or order.' },
        { question: 'How do I add a second URL?', answer: 'Use url for the primary link and optional extraLinkUrl / extraLinkLabel for one more link.' },
      ],
      de: [
        { question: 'Ist das dasselbe wie ein Update?', answer: 'Nein. Updates sind öffentliche Feed-Beiträge. Artefakte sind Client-Lieferungen an einen Kontakt.' },
        { question: 'Kann ich eine Order anhängen?', answer: 'Ja. Übergib orderId, wenn das Artefakt zu einem Quote oder einer Order gehört.' },
        { question: 'Wie füge ich eine zweite URL hinzu?', answer: 'Nutze url für den Hauptlink und optional extraLinkUrl / extraLinkLabel für einen weiteren Link.' },
      ],
    },
  },
  'artifact-list': {
    keywords: {
      en: ['list artifacts', 'delivery status', 'sent deliverables'],
      de: ['Artefakte anzeigen', 'Lieferstatus', 'gesendete Lieferungen'],
    },
    useCases: {
      en: ['See which deliverables are ready or already sent', 'Filter artifacts by contact or type'],
      de: ['Sehen, welche Lieferungen ready oder bereits gesendet sind', 'Artefakte nach Kontakt oder Typ filtern'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I filter by status?', answer: 'Yes. Filter by draft, ready, sent, or archived.' },
        { question: 'Can I filter by contact?', answer: 'Yes. Pass contactId to see only that contact’s artifacts.' },
      ],
      de: [
        { question: 'Kann ich nach Status filtern?', answer: 'Ja. Filtere nach draft, ready, sent oder archived.' },
        { question: 'Kann ich nach Kontakt filtern?', answer: 'Ja. Übergib contactId, um nur Artefakte dieses Kontakts zu sehen.' },
      ],
    },
  },
  'artifact-get': {
    keywords: {
      en: ['get artifact', 'show deliverable', 'load delivery'],
      de: ['Artefakt abrufen', 'Lieferung anzeigen'],
    },
    useCases: {
      en: ['Load artifact details before drafting a delivery message'],
      de: ['Artefakt-Details laden, bevor eine Liefernachricht entworfen wird'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'What does this return?', answer: 'Title, type, status, summary, urls, hasPassword (boolean), links, and attached contact details. Never the plaintext password.' },
        { question: 'When should I use get vs list?', answer: 'Use get when you already know the artifact ID; use list to discover IDs.' },
      ],
      de: [
        { question: 'Was wird zurückgegeben?', answer: 'Titel, Typ, Status, Summary, URLs, hasPassword (Boolean), Links und Kontakt-Details — nie das Klartext-Passwort.' },
        { question: 'Wann get und wann list?', answer: 'get, wenn die Artefakt-ID bekannt ist; list, um IDs zu finden.' },
      ],
    },
  },
  'artifact-update': {
    keywords: {
      en: ['update artifact', 'edit deliverable', 'mark ready'],
      de: ['Artefakt aktualisieren', 'Lieferung bearbeiten', 'ready setzen'],
    },
    useCases: {
      en: ['Change artifact URLs or mark an artifact ready before delivery'],
      de: ['Artefakt-URLs ändern oder vor der Lieferung auf ready setzen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I mark an artifact ready without sending?', answer: 'Yes. Set status to ready, then use artifact-deliver when you want to send.' },
        { question: 'Does update send a message?', answer: 'No. Use artifact-deliver to draft and send.' },
      ],
      de: [
        { question: 'Kann ich ready setzen ohne zu senden?', answer: 'Ja. Setze status auf ready und nutze danach artifact-deliver zum Senden.' },
        { question: 'Sendet update eine Nachricht?', answer: 'Nein. Zum Entwerfen und Senden nutze artifact-deliver.' },
      ],
    },
  },
  'artifact-delete': {
    keywords: {
      en: ['delete artifact', 'remove deliverable'],
      de: ['Artefakt löschen', 'Lieferung entfernen'],
    },
    useCases: {
      en: ['Remove an artifact created by mistake'],
      de: ['Ein versehentlich erstelltes Artefakt entfernen'],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Does delete unsend a message?', answer: 'No. It only removes the artifact record. Prefer status archived for soft retirement.' },
        { question: 'Can I undo delete?', answer: 'No. Deletion is permanent.' },
      ],
      de: [
        { question: 'Macht delete eine Nachricht rückgängig?', answer: 'Nein. Es entfernt nur den Artefakt-Eintrag. Für weiches Ablegen status archived nutzen.' },
        { question: 'Kann ich Löschen rückgängig machen?', answer: 'Nein. Das Löschen ist endgültig.' },
      ],
    },
  },
  'artifact-deliver': {
    keywords: {
      en: ['deliver artifact', 'send delivery', 'send project update', 'send demo link', 'deliver multiple'],
      de: ['Artefakt liefern', 'Lieferung senden', 'Projekt-Update senden', 'Demo-Link senden', 'mehrere liefern'],
    },
    useCases: {
      en: [
        'Draft and send one email for several finished artifacts',
        'Deliver slides and a demo link to a client in a single editable message',
      ],
      de: [
        'Eine E-Mail für mehrere fertige Artefakte entwerfen und senden',
        'Folien und Demo-Link in einer editierbaren Nachricht an einen Kunden liefern',
      ],
    },
    category: 'communication',
    faq: {
      en: [
        { question: 'Can I deliver multiple artifacts at once?', answer: 'Yes. Pass several artifact IDs (comma-separated). One message is drafted and sent; all included artifacts become sent.' },
        { question: 'Does it send automatically?', answer: 'No. A draft is generated first; the final message must be approved before send.' },
        { question: 'What happens after send?', answer: 'One delivery record is created per recipient, all included artifacts become sent with deliveredAt set, and messaging logs a contact activity per recipient.' },
        { question: 'Who receives the message?', answer: 'Pass contactIds (comma-separated; one id is fine). If omitted, unique contacts attached to the artifacts are used. Email/SMS/WhatsApp uses each contact’s email or phone.' },
      ],
      de: [
        { question: 'Kann ich mehrere Artefakte auf einmal liefern?', answer: 'Ja. Übergib mehrere Artefakt-IDs (kommagetrennt). Es wird eine Nachricht entworfen und gesendet; alle enthaltenen Artefakte werden sent.' },
        { question: 'Wird automatisch gesendet?', answer: 'Nein. Zuerst entsteht ein Entwurf; die finale Nachricht muss vor dem Versand freigegeben werden.' },
        { question: 'Was passiert nach dem Versand?', answer: 'Pro Empfänger entsteht ein Delivery-Eintrag, alle enthaltenen Artefakte werden sent mit deliveredAt, und Messaging loggt pro Empfänger eine Kontakt-Aktivität.' },
        { question: 'Wer empfängt die Nachricht?', answer: 'Übergib contactIds (kommagetrennt; eine ID reicht). Fehlt das, werden die eindeutigen Kontakte an den Artefakten genutzt. E-Mail/SMS/WhatsApp nutzt E-Mail oder Telefon jedes Kontakts.' },
      ],
    },
  },
  'secret-list': {
    keywords: {
      en: ['list secrets', 'agent secret keys', 'credentials configured', 'API keys set'],
      de: ['Secrets auflisten', 'Agent Secret-Keys', 'Credentials prüfen', 'API-Keys gesetzt'],
    },
    useCases: {
      en: [
        'See which secret keys are configured on an agent',
        'Check before wiring an integration that needs credentials',
        'Audit credential coverage without exposing values',
      ],
      de: [
        'Sehen, welche Secret-Keys auf einem Agenten gesetzt sind',
        'Vor einer Integration prüfen, ob Credentials fehlen',
        'Credential-Abdeckung prüfen, ohne Werte preiszugeben',
      ],
    },
    category: 'security',
    faq: {
      en: [
        { question: 'Does listing secrets return the values?', answer: 'No. Only key names are returned — never secret values.' },
        { question: 'How do I check a specific key?', answer: 'Use the secret status action with the key names you care about.' },
      ],
      de: [
        { question: 'Gibt das Auflisten die Secret-Werte zurück?', answer: 'Nein. Es werden nur Key-Namen zurückgegeben — niemals Secret-Werte.' },
        { question: 'Wie prüfe ich einen bestimmten Key?', answer: 'Nutze die Secret-Status-Aktion mit den gewünschten Key-Namen.' },
      ],
    },
  },
  'secret-status': {
    keywords: {
      en: ['secret status', 'is API key set', 'credential check', 'env key present'],
      de: ['Secret-Status', 'ist API-Key gesetzt', 'Credential-Check', 'Env-Key vorhanden'],
    },
    useCases: {
      en: [
        'Verify required secrets before running an integration',
        'Confirm a rotated key is stored',
        'Gate workflows on missing credentials',
      ],
      de: [
        'Benötigte Secrets vor einer Integration prüfen',
        'Bestätigen, dass ein rotierter Key gespeichert ist',
        'Workflows an fehlenden Credentials ausrichten',
      ],
    },
    category: 'security',
    faq: {
      en: [
        { question: 'What does status return?', answer: 'True/false per key for whether it is set — never the secret value.' },
      ],
      de: [
        { question: 'Was liefert der Status?', answer: 'Pro Key true/false, ob er gesetzt ist — niemals den Secret-Wert.' },
      ],
    },
  },
  'secret-set': {
    keywords: {
      en: ['set secret', 'store API key', 'save agent credential', 'encrypted secret'],
      de: ['Secret setzen', 'API-Key speichern', 'Agent-Credential speichern', 'verschlüsseltes Secret'],
    },
    useCases: {
      en: [
        'Store an integration API token on the agent',
        'Replace a rotated credential',
        'Provide a missing env key for a warp',
      ],
      de: [
        'Einen Integrations-API-Token am Agenten speichern',
        'Ein rotiertes Credential ersetzen',
        'Einen fehlenden Env-Key für eine Aktion hinterlegen',
      ],
    },
    category: 'security',
    faq: {
      en: [
        { question: 'Can I read the value back later?', answer: 'No. List and status never return values. Only warp approvals can temporarily unlock a value for execution.' },
        { question: 'What format must the key use?', answer: 'UPPER_SNAKE_CASE using A–Z, 0–9, and underscore only.' },
      ],
      de: [
        { question: 'Kann ich den Wert später wieder lesen?', answer: 'Nein. Listen und Status geben nie Werte zurück. Nur Warp-Freigaben können einen Wert vorübergehend für die Ausführung freischalten.' },
        { question: 'Welches Format braucht der Key?', answer: 'UPPER_SNAKE_CASE nur mit A–Z, 0–9 und Unterstrich.' },
      ],
    },
  },
  'secret-clear': {
    keywords: {
      en: ['clear secret', 'delete API key', 'remove credential', 'revoke agent secret'],
      de: ['Secret löschen', 'API-Key entfernen', 'Credential entfernen', 'Agent-Secret widerrufen'],
    },
    useCases: {
      en: [
        'Remove a credential the agent no longer needs',
        'Clear a key before rotating to a new value',
        'Revoke access after an integration is disconnected',
      ],
      de: [
        'Ein Credential entfernen, das der Agent nicht mehr braucht',
        'Einen Key vor der Rotation löschen',
        'Zugang nach dem Trennen einer Integration widerrufen',
      ],
    },
    category: 'security',
    faq: {
      en: [
        { question: 'Is clearing permanent?', answer: 'Yes. The encrypted value is deleted. You must set the secret again to restore it.' },
      ],
      de: [
        { question: 'Ist das Löschen endgültig?', answer: 'Ja. Der verschlüsselte Wert wird gelöscht. Du musst das Secret erneut setzen, um es wiederherzustellen.' },
      ],
    },
  },
  'proposal-create': {
    keywords: { en: ['client proposal', 'service proposal', 'custom quote', 'proposal builder'], de: ['Kundenangebot', 'Dienstleistungsangebot', 'individuelles Angebot', 'Angebot erstellen'] },
    useCases: { en: ['Turn a discovery call into a scoped client proposal', 'Keep foundational services required while offering useful upgrades', 'Create a formal quote only after the client confirms'], de: ['Ein Gespräch in ein klares Kundenangebot überführen', 'Grundlagen fix halten und passende Erweiterungen anbieten', 'Ein verbindliches Angebot erst nach der Kundenbestätigung erstellen'] },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can a client remove every item from a proposal?', answer: 'No. Items marked as required always remain included; only optional scope can be changed.' },
        { question: 'When is the formal quote created?', answer: 'Only when the client confirms their chosen scope. It is then emailed to the contact immediately.' },
      ],
      de: [
        { question: 'Kann ein Kunde alle Positionen abwählen?', answer: 'Nein. Als erforderlich markierte Positionen bleiben immer enthalten; nur optionale Leistungen sind wählbar.' },
        { question: 'Wann wird das verbindliche Angebot erstellt?', answer: 'Erst wenn der Kunde den gewählten Umfang bestätigt. Danach wird es sofort per E-Mail versendet.' },
      ],
    },
  },
  'proposal-list': {
    keywords: {
      en: ['list client proposals', 'proposal follow-up', 'proposal status', 'confirmed proposal', 'client quote status'],
      de: ['Kundenangebote anzeigen', 'Angebotsnachverfolgung', 'Angebotsstatus', 'bestätigtes Angebot', 'Kundenangebot Status'],
    },
    useCases: {
      en: [
        'Review the proposals created after client conversations',
        'See which clients have confirmed their selected scope',
        'Find the formal quote created from a confirmed proposal',
      ],
      de: [
        'Die nach Kundengesprächen erstellten Angebote prüfen',
        'Sehen, welche Kunden ihren gewählten Umfang bestätigt haben',
        'Das verbindliche Angebot aus einem bestätigten Kundenangebot finden',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Does this create a quote?', answer: 'No. It only reads proposal status. A formal quote is created when the client confirms their scope on the shared page.' },
        { question: 'What does converted mean?', answer: 'The client confirmed their selection and JoAi created the associated quote.' },
      ],
      de: [
        { question: 'Erstellt diese Aktion ein verbindliches Angebot?', answer: 'Nein. Sie liest nur den Angebotsstatus. Ein verbindliches Angebot entsteht erst, wenn der Kunde den Umfang auf der geteilten Seite bestätigt.' },
        { question: 'Was bedeutet konvertiert?', answer: 'Der Kunde hat seine Auswahl bestätigt und JoAi hat das zugehörige verbindliche Angebot erstellt.' },
      ],
    },
  },
  'proposal-update': {
    keywords: {
      en: ['update client proposal', 'edit proposal', 'add agreements', 'change proposal terms', 'proposal access code'],
      de: ['Kundenangebot bearbeiten', 'Angebot aktualisieren', 'Vereinbarungen ergänzen', 'Angebotskonditionen ändern', 'Angebot Zugangscode'],
    },
    useCases: {
      en: [
        'Add agreements and a go-live date after talking to the client',
        'Adjust the objective, introduction, or next step of an open proposal',
        'Change the coupon, price mode, validity, or access code before the client confirms',
      ],
      de: [
        'Vereinbarungen und ein Go-live-Datum nach dem Kundengespräch ergänzen',
        'Ziel, Einleitung oder nächsten Schritt eines offenen Angebots anpassen',
        'Gutschein, Preismodus, Gültigkeit oder Zugangscode vor der Kundenbestätigung ändern',
      ],
    },
    category: 'commerce',
    faq: {
      en: [
        { question: 'Can I change the items on an existing proposal?', answer: 'Yes, with the proposal item tools: set_client_proposal_items, add_client_proposal_item, update_client_proposal_item, or remove_client_proposal_item. This update tool only changes the proposal metadata.' },
        { question: 'Can I update a proposal the client already accepted?', answer: 'No. Only proposals that are not yet accepted can be changed.' },
      ],
      de: [
        { question: 'Kann ich die Positionen eines bestehenden Angebots ändern?', answer: 'Ja, mit den Angebotspositions-Tools: set_client_proposal_items, add_client_proposal_item, update_client_proposal_item oder remove_client_proposal_item. Dieses Update-Tool ändert nur die Angebotsmetadaten.' },
        { question: 'Kann ich ein bereits angenommenes Angebot aktualisieren?', answer: 'Nein. Nur Angebote, die noch nicht angenommen wurden, lassen sich ändern.' },
      ],
    },
  },
  'proposal-get': {
    keywords: { en: ['get client proposal', 'view proposal', 'proposal items', 'proposal status'], de: ['Kundenangebot ansehen', 'Angebot öffnen', 'Angebotspositionen', 'Angebotsstatus'] },
    useCases: { en: ['Read a proposal before editing its items', 'Check the current status and share URL'], de: ['Ein Angebot vor dem Bearbeiten der Positionen lesen', 'Aktuellen Status und Freigabelink prüfen'] },
    category: 'commerce',
  },
  'proposal-items-set': {
    keywords: { en: ['replace proposal items', 'set proposal items', 'restructure proposal', 'proposal scope'], de: ['Angebotspositionen ersetzen', 'Angebotspositionen setzen', 'Angebot umstrukturieren', 'Angebotsumfang'] },
    useCases: { en: ['Replace the complete scope of a proposal', 'Restructure or dissolve choice groups'], de: ['Den kompletten Umfang eines Angebots ersetzen', 'Auswahlgruppen umstrukturieren oder auflösen'] },
    category: 'commerce',
    faq: { en: [{ question: 'Does this send the proposal?', answer: 'No. It only saves the new item list. Use publish_client_proposal when the proposal should be ready to share.' }], de: [{ question: 'Wird das Angebot damit versendet?', answer: 'Nein. Es speichert nur die neue Positionsliste. Nutze publish_client_proposal, wenn das Angebot teilbar sein soll.' }] },
  },
  'proposal-item-add': {
    keywords: { en: ['add proposal item', 'add service to proposal', 'proposal scope'], de: ['Angebotsposition hinzufügen', 'Leistung zum Angebot hinzufügen', 'Angebotsumfang'] },
    useCases: { en: ['Add one service or product variation to a proposal', 'Offer an optional upgrade'], de: ['Eine Dienstleistung oder Produktvariante zum Angebot hinzufügen', 'Ein optionales Upgrade anbieten'] },
    category: 'commerce',
  },
  'proposal-item-update': {
    keywords: { en: ['update proposal item', 'change proposal price', 'proposal quantity', 'proposal required'], de: ['Angebotsposition aktualisieren', 'Angebotspreis ändern', 'Angebotsmenge', 'Angebot Pflichtposition'] },
    useCases: { en: ['Change the quantity or price of one item', 'Mark an item required or optional', 'Move an item into or out of a choice group'], de: ['Menge oder Preis einer Position ändern', 'Eine Position als Pflicht oder optional markieren', 'Eine Position in eine Auswahlgruppe verschieben oder daraus entfernen'] },
    category: 'commerce',
    faq: { en: [{ question: 'Are prices in euros or cents?', answer: 'Prices are in cents. For example, 120000 means 1,200.00.' }], de: [{ question: 'Sind Preise in Euro oder Cent?', answer: 'Preise sind in Cent. 120000 bedeutet zum Beispiel 1.200,00.' }] },
  },
  'proposal-item-remove': {
    keywords: { en: ['remove proposal item', 'delete proposal item', 'remove proposal scope'], de: ['Angebotsposition entfernen', 'Angebotsposition löschen', 'Angebotsumfang entfernen'] },
    useCases: { en: ['Remove one item from a proposal', 'Clear the last member of a choice group'], de: ['Eine Position aus einem Angebot entfernen', 'Das letzte Mitglied einer Auswahlgruppe entfernen'] },
    category: 'commerce',
    faq: { en: [{ question: 'Can I remove every item?', answer: 'No. The last remaining item cannot be removed. Use set_client_proposal_items to replace the full list.' }], de: [{ question: 'Kann ich alle Positionen entfernen?', answer: 'Nein. Die letzte verbleibende Position kann nicht entfernt werden. Nutze set_client_proposal_items, um die komplette Liste zu ersetzen.' }] },
  },
  'proposal-delete': {
    keywords: { en: ['delete client proposal', 'remove proposal', 'delete draft proposal'], de: ['Kundenangebot löschen', 'Angebot entfernen', 'Angebotsentwurf löschen'] },
    useCases: { en: ['Delete a draft, expired, or archived proposal', 'Clean up a proposal created by mistake'], de: ['Ein Entwurfs-, abgelaufenes oder archiviertes Angebot löschen', 'Ein versehentlich erstelltes Angebot aufräumen'] },
    category: 'commerce',
    faq: { en: [{ question: 'Can I delete a sent proposal?', answer: 'No. Sent proposals must be archived first; converted proposals cannot be deleted.' }], de: [{ question: 'Kann ich ein gesendetes Angebot löschen?', answer: 'Nein. Gesendete Angebote müssen zuerst archiviert werden; angenommene Angebote können nicht gelöscht werden.' }] },
  },
  'proposal-archive': {
    keywords: { en: ['archive client proposal', 'hide proposal', 'inactive proposal'], de: ['Kundenangebot archivieren', 'Angebot ausblenden', 'inaktives Angebot'] },
    useCases: { en: ['Hide a proposal that is no longer active', 'Keep a proposal without deleting it'], de: ['Ein nicht mehr aktives Angebot ausblenden', 'Ein Angebot behalten, ohne es zu löschen'] },
    category: 'commerce',
    faq: { en: [{ question: 'Does archiving delete the proposal?', answer: 'No. It hides the proposal from the default list and public share page; the record is kept.' }], de: [{ question: 'Löscht das Archivieren das Angebot?', answer: 'Nein. Es blendet das Angebot aus der Standardliste und der öffentlichen Freigabeseite aus; der Datensatz bleibt erhalten.' }] },
  },
  'proposal-publish': {
    keywords: { en: ['publish client proposal', 'make proposal shareable', 'send proposal link'], de: ['Kundenangebot veröffentlichen', 'Angebot teilbar machen', 'Angebotslink senden'] },
    useCases: { en: ['Mark a reviewed proposal as ready to share', 'Make the share URL live before sending it'], de: ['Ein geprüftes Angebot als teilbar markieren', 'Den Freigabelink vor dem Versenden aktivieren'] },
    category: 'commerce',
    faq: { en: [{ question: 'Does this email the client?', answer: 'No. It only makes the share link live. Share the returned URL yourself.' }], de: [{ question: 'Wird das Angebot per E-Mail an den Kunden gesendet?', answer: 'Nein. Es macht nur den Freigabelink aktiv. Teile die zurückgegebene URL selbst.' }] },
  },
}
