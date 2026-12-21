import type { WarpExtras } from '../types'

export const meta: Record<string, WarpExtras> = {
  'book': {
    keywords: {
      en: ['book appointment', 'schedule appointment', 'make reservation', 'book meeting', 'schedule visit', 'appointment booking'],
      de: ['Termin buchen', 'Termin vereinbaren', 'Reservierung machen', 'Besprechung buchen', 'Besuch planen', 'Terminbuchung'],
    },
    useCases: {
      en: ['Schedule a consultation with a service provider', 'Book a recurring weekly appointment for a client', 'Reserve a time slot on behalf of someone else'],
      de: ['Eine Beratung bei einem Dienstleister vereinbaren', 'Einen wöchentlich wiederkehrenden Termin für einen Kunden buchen', 'Einen Zeitslot im Namen einer anderen Person reservieren'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How do I book an appointment?',
          answer:
            'Simply select an available time slot and provide your details to book an appointment.',
        },
        {
          question: 'Can I book an appointment for someone else?',
          answer:
            'Yes, you can book on behalf of someone else by providing their contact details during the booking process.',
        },
      ],
      de: [
        {
          question: 'Wie buche ich einen Termin?',
          answer:
            'Wähle einfach einen verfügbaren Zeitslot und gib deine Daten ein, um einen Termin zu buchen.',
        },
        {
          question: 'Kann ich einen Termin für jemand anderen buchen?',
          answer:
            'Ja, du kannst im Namen einer anderen Person buchen, indem du deren Kontaktdaten während des Buchungsvorgangs angibst.',
        },
      ],
    },
  },

  'cancel': {
    keywords: {
      en: ['cancel appointment', 'remove booking', 'delete appointment', 'unbook slot'],
      de: ['Termin absagen', 'Buchung entfernen', 'Termin löschen', 'Zeitslot freigeben'],
    },
    useCases: {
      en: ['Cancel a meeting you can no longer attend', 'Free up a booked slot due to a scheduling conflict', 'Remove a duplicate or accidental booking'],
      de: ['Eine Besprechung absagen, an der du nicht mehr teilnehmen kannst', 'Einen gebuchten Slot wegen eines Terminkonfikts freigeben', 'Eine doppelte oder versehentliche Buchung entfernen'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'Can I cancel an appointment at any time?',
          answer:
            'You can cancel anytime before the appointment, but the provider may enforce a cancellation policy with a minimum notice period or a cancellation fee.',
        },
        {
          question: 'Is there a cancellation fee for appointments?',
          answer:
            'It depends on the provider\'s policy. Some require 24-hour notice for free cancellation, while others may charge a fee for late cancellations or no-shows.',
        },
      ],
      de: [
        {
          question: 'Kann ich einen Termin jederzeit absagen?',
          answer:
            'Du kannst jederzeit vor dem Termin absagen, aber der Anbieter kann eine Stornierungsrichtlinie mit Mindestfrist oder Stornogebühr haben.',
        },
        {
          question: 'Gibt es eine Stornogebühr für Termine?',
          answer:
            'Das hängt von der Richtlinie des Anbieters ab. Manche verlangen eine 24-Stunden-Frist für kostenlose Stornierung, andere berechnen eine Gebühr bei kurzfristiger Absage oder Nichterscheinen.',
        },
      ],
    },
  },

  'reschedule': {
    keywords: {
      en: ['reschedule appointment', 'change appointment time', 'move booking', 'update appointment'],
      de: ['Termin verschieben', 'Terminzeit ändern', 'Buchung verlegen', 'Termin aktualisieren'],
    },
    useCases: {
      en: ['Move a client meeting to a later time slot', 'Reschedule an appointment due to an unexpected conflict', 'Shift a recurring booking to a different day of the week'],
      de: ['Ein Kundengespräch auf einen späteren Zeitslot verschieben', 'Einen Termin wegen eines unerwarteten Konflikts umplanen', 'Eine wiederkehrende Buchung auf einen anderen Wochentag verlegen'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How do I reschedule an existing appointment?',
          answer:
            'Select your booked appointment and choose a new available time slot. The original slot is freed up automatically once you confirm the new time.',
        },
        {
          question: 'Are there restrictions on rescheduling appointments?',
          answer:
            'Rescheduling may be limited by the provider\'s policy, such as a minimum notice period or a maximum number of changes per booking.',
        },
      ],
      de: [
        {
          question: 'Wie verschiebe ich einen bestehenden Termin?',
          answer:
            'Wähle deinen gebuchten Termin und suche einen neuen verfügbaren Zeitslot aus. Der ursprüngliche Slot wird automatisch freigegeben, sobald du die neue Zeit bestätigst.',
        },
        {
          question: 'Gibt es Einschränkungen beim Verschieben von Terminen?',
          answer:
            'Das Verschieben kann durch die Richtlinie des Anbieters eingeschränkt sein, z. B. durch eine Mindestfrist oder eine maximale Anzahl an Änderungen pro Buchung.',
        },
      ],
    },
  },

  'availability': {
    keywords: {
      en: ['check availability', 'available time slots', 'open appointments', 'free schedule slots'],
      de: ['Verfügbarkeit prüfen', 'verfügbare Zeitslots', 'offene Termine', 'freie Terminslots'],
    },
    useCases: {
      en: ['Browse available slots for next week before booking', 'Check if a specific date and time is still open', 'Find the earliest available appointment slot'],
      de: ['Verfügbare Slots für nächste Woche vor der Buchung durchsuchen', 'Prüfen, ob ein bestimmtes Datum und eine bestimmte Uhrzeit noch frei ist', 'Den frühesten verfügbaren Terminslot finden'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How are available appointment slots determined?',
          answer:
            'Available slots are based on the provider\'s configured working hours, existing bookings, and buffer times between appointments. Only genuinely open slots are shown.',
        },
        {
          question: 'Can I check availability for a specific date?',
          answer:
            'Yes, specify a date to see all open time slots for that day. You can also browse multiple days to find the most convenient option.',
        },
      ],
      de: [
        {
          question: 'Wie werden verfügbare Terminslots ermittelt?',
          answer:
            'Verfügbare Slots basieren auf den konfigurierten Arbeitszeiten des Anbieters, bestehenden Buchungen und Pufferzeiten zwischen Terminen. Es werden nur tatsächlich freie Slots angezeigt.',
        },
        {
          question: 'Kann ich die Verfügbarkeit für ein bestimmtes Datum prüfen?',
          answer:
            'Ja, gib ein Datum an, um alle offenen Zeitslots für diesen Tag zu sehen. Du kannst auch mehrere Tage durchsuchen, um die passendste Option zu finden.',
        },
      ],
    },
  },

  'onboarding': {
    keywords: {
      en: ['appointment onboarding', 'setup appointments', 'appointment system intro', 'get started appointments'],
      de: ['Termin-Onboarding', 'Termine einrichten', 'Terminsystem Einführung', 'mit Terminen starten'],
    },
    useCases: {
      en: ['Set up an appointment system for a new business', 'Walk through initial configuration of booking rules and hours', 'Onboard a team to start accepting appointment bookings'],
      de: ['Ein Terminsystem für ein neues Geschäft einrichten', 'Die Erstkonfiguration von Buchungsregeln und Öffnungszeiten durchgehen', 'Ein Team onboarden, um Terminbuchungen anzunehmen'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'What do I need to set up an appointment system?',
          answer:
            'You need to define your available hours, appointment duration, and basic booking rules. The onboarding walks you through each step so your system is ready to accept bookings.',
        },
        {
          question: 'How long does appointment onboarding take?',
          answer:
            'The initial setup takes just a few minutes. You configure your schedule, set policies, and can start accepting bookings immediately afterward.',
        },
      ],
      de: [
        {
          question: 'Was brauche ich, um ein Terminsystem einzurichten?',
          answer:
            'Du musst deine verfügbaren Zeiten, die Termindauer und grundlegende Buchungsregeln festlegen. Das Onboarding führt dich durch jeden Schritt, damit dein System bereit ist, Buchungen anzunehmen.',
        },
        {
          question: 'Wie lange dauert das Termin-Onboarding?',
          answer:
            'Die Ersteinrichtung dauert nur wenige Minuten. Du konfigurierst deinen Zeitplan, legst Richtlinien fest und kannst danach sofort Buchungen annehmen.',
        },
      ],
    },
  },

  'request-create': {
    keywords: {
      en: ['request appointment', 'appointment request', 'ask for appointment', 'submit booking request'],
      de: ['Termin anfragen', 'Terminanfrage', 'um Termin bitten', 'Buchungsanfrage einreichen'],
    },
    useCases: {
      en: ['Request a consultation that requires provider approval', 'Submit a booking request for a high-demand time slot', 'Ask for an appointment outside regular booking hours'],
      de: ['Eine Beratung anfragen, die eine Genehmigung des Anbieters erfordert', 'Eine Buchungsanfrage für einen stark nachgefragten Zeitslot einreichen', 'Einen Termin außerhalb der regulären Buchungszeiten anfragen'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'When should I use an appointment request instead of direct booking?',
          answer:
            'Use a request when the provider needs to manually approve bookings, such as for high-demand slots, consultations requiring preparation, or appointments outside regular hours.',
        },
        {
          question: 'What happens after I submit an appointment request?',
          answer:
            'The provider receives your request and can approve or decline it. You are notified once a decision is made, and the slot is reserved only upon approval.',
        },
      ],
      de: [
        {
          question: 'Wann sollte ich eine Terminanfrage statt einer direkten Buchung verwenden?',
          answer:
            'Nutze eine Anfrage, wenn der Anbieter Buchungen manuell genehmigen muss, z. B. bei stark nachgefragten Slots, Beratungen mit Vorbereitung oder Terminen außerhalb der regulären Zeiten.',
        },
        {
          question: 'Was passiert, nachdem ich eine Terminanfrage eingereicht habe?',
          answer:
            'Der Anbieter erhält deine Anfrage und kann sie annehmen oder ablehnen. Du wirst benachrichtigt, sobald eine Entscheidung getroffen wurde, und der Slot wird erst bei Genehmigung reserviert.',
        },
      ],
    },
  },

  'upsert-policy': {
    keywords: {
      en: ['appointment policy', 'booking policy', 'cancellation policy', 'appointment rules'],
      de: ['Terminrichtlinie', 'Buchungsrichtlinie', 'Stornierungsrichtlinie', 'Terminregeln'],
    },
    useCases: {
      en: ['Set a 24-hour cancellation policy for appointments', 'Define no-show fees to reduce missed bookings', 'Update booking terms to require deposits for premium services'],
      de: ['Eine 24-Stunden-Stornierungsrichtlinie für Termine festlegen', 'No-Show-Gebühren definieren, um verpasste Buchungen zu reduzieren', 'Buchungsbedingungen aktualisieren, um Anzahlungen für Premium-Dienste zu verlangen'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'What policies can I configure for my appointments?',
          answer:
            'You can set cancellation deadlines, no-show fees, required deposits, rescheduling limits, and minimum notice periods. Policies are enforced automatically on every booking.',
        },
        {
          question: 'Can I update my appointment policy after it is created?',
          answer:
            'Yes, you can update your policy at any time. Changes apply to new bookings immediately; existing bookings follow the policy that was active when they were made.',
        },
      ],
      de: [
        {
          question: 'Welche Richtlinien kann ich für meine Termine konfigurieren?',
          answer:
            'Du kannst Stornierungsfristen, No-Show-Gebühren, Anzahlungen, Umbuchungslimits und Mindestvorlaufzeiten festlegen. Richtlinien werden automatisch bei jeder Buchung durchgesetzt.',
        },
        {
          question: 'Kann ich meine Terminrichtlinie nachträglich ändern?',
          answer:
            'Ja, du kannst deine Richtlinie jederzeit aktualisieren. Änderungen gelten sofort für neue Buchungen; bestehende Buchungen behalten die zum Buchungszeitpunkt gültige Richtlinie.',
        },
      ],
    },
  },

  'configure': {
    keywords: {
      en: ['configure appointments', 'appointment settings', 'setup booking system', 'appointment configuration', 'manage availability', 'sync opening hours'],
      de: ['Termine konfigurieren', 'Termineinstellungen', 'Buchungssystem einrichten', 'Terminkonfiguration', 'Verfügbarkeit verwalten', 'Öffnungszeiten synchronisieren'],
    },
    useCases: {
      en: ['Set different availability hours for each day of the week', 'Keep availability synchronized with published business hours', 'Configure buffer times between consecutive appointments'],
      de: ['Verschiedene Verfügbarkeitszeiten für jeden Wochentag festlegen', 'Verfügbarkeit mit veröffentlichten Geschäftszeiten synchron halten', 'Pufferzeiten zwischen aufeinanderfolgenden Terminen konfigurieren'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How do I configure my appointment system?',
          answer:
            'Set up your availability, booking rules, and notification preferences through the configuration action. You can define time slots, buffer times, and cancellation policies.',
        },
        {
          question: 'Can I set different availability for different days?',
          answer:
            'Yes, the configuration allows you to set custom availability per day of the week, including different time slots and blocked-off periods.',
        },
      ],
      de: [
        {
          question: 'Wie konfiguriere ich mein Terminsystem?',
          answer:
            'Richte deine Verfügbarkeit, Buchungsregeln und Benachrichtigungseinstellungen über die Konfigurationsaktion ein. Du kannst Zeitslots, Pufferzeiten und Stornierungsrichtlinien festlegen.',
        },
        {
          question: 'Kann ich verschiedene Verfügbarkeiten für verschiedene Tage festlegen?',
          answer:
            'Ja, die Konfiguration ermöglicht es dir, benutzerdefinierte Verfügbarkeiten pro Wochentag festzulegen, einschließlich verschiedener Zeitslots und gesperrter Zeiträume.',
        },
      ],
    },
  },

  'confirm': {
    keywords: {
      en: ['appointment confirmation', 'meeting confirmation', 'view booking', 'add to calendar', 'confirmed appointment'],
      de: ['Terminbestätigung', 'Bestätigungsseite', 'Termin ansehen', 'Zum Kalender hinzufügen', 'bestätigter Termin'],
    },
    useCases: {
      en: ['Share a confirmed meeting link with an attendee', 'Let attendees add a meeting to their calendar', 'Provide a page to view meeting details and join link'],
      de: ['Einen Bestätigungslink mit einem Teilnehmer teilen', 'Teilnehmern ermöglichen, einen Termin zum Kalender hinzuzufügen', 'Eine Seite mit Termindetails und Teilnahmelink bereitstellen'],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How do I share a confirmed appointment?',
          answer:
            'After booking, copy the confirmation link and send it to the attendee. They can view the meeting details and add it to their calendar.',
        },
        {
          question: 'Can an attendee cancel from the confirmation page?',
          answer:
            'Yes, the confirmation page includes a cancel option that the attendee can use to cancel the appointment.',
        },
      ],
      de: [
        {
          question: 'Wie teile ich einen bestätigten Termin?',
          answer:
            'Kopiere nach der Buchung den Bestätigungslink und sende ihn an den Teilnehmer. Er kann die Termindetails ansehen und zu seinem Kalender hinzufügen.',
        },
        {
          question: 'Kann ein Teilnehmer von der Bestätigungsseite aus absagen?',
          answer:
            'Ja, die Bestätigungsseite hat eine Absagen-Funktion, die der Teilnehmer nutzen kann, um den Termin zu stornieren.',
        },
      ],
    },
  },

  'request-approve': {
    keywords: {
      en: ['approve appointment request', 'confirm booking', 'approve reservation', 'accept appointment', 'manage requests'],
      de: ['Terminanfrage bestätigen', 'Buchung freigeben', 'Reservierung bestätigen', 'Termin annehmen', 'Anfragen verwalten'],
    },
    useCases: {
      en: [
        'Approve pending appointment requests from customers',
        'Decline booking requests with a reason when slots are unavailable',
        'Review customer details and preferences before confirming a booking',
        'Manage appointment queue for high-demand services like restaurant tables',
      ],
      de: [
        'Ausstehende Terminanfragen von Kunden bestätigen',
        'Buchungsanfragen mit Grund ablehnen, wenn Slots nicht verfügbar sind',
        'Kundendetails und Präferenzen prüfen, bevor eine Buchung bestätigt wird',
        'Terminwarteschlange für stark nachgefragte Dienstleistungen wie Restauranttische verwalten',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How do I approve a pending appointment request?',
          answer:
            'Review the request details including the customer name, preferred time, and any notes they submitted. Click approve to confirm the booking — the meeting is created and the customer is notified.',
        },
        {
          question: 'Can I decline a request and provide a reason?',
          answer:
            'Yes, you can decline any pending request with an optional reason like "slot no longer available" or "requested service needs consultation first".',
        },
        {
          question: 'What happens when I approve a request?',
          answer:
            'The slot is confirmed, a meeting is created, and the team is notified. The customer receives their confirmation details automatically.',
        },
      ],
      de: [
        {
          question: 'Wie bestätige ich eine ausstehende Terminanfrage?',
          answer:
            'Prüfe die Anfragedetails wie Kundenname, Wunschtermin und Notizen. Klicke auf Bestätigen, um die Buchung freizugeben — der Termin wird erstellt und der Kunde benachrichtigt.',
        },
        {
          question: 'Kann ich eine Anfrage ablehnen und einen Grund angeben?',
          answer:
            'Ja, du kannst jede ausstehende Anfrage mit einem optionalen Grund ablehnen, z. B. "Slot nicht mehr verfügbar" oder "Gewünschter Dienst erfordert vorherige Beratung".',
        },
        {
          question: 'Was passiert, wenn ich eine Anfrage bestätige?',
          answer:
            'Der Slot wird bestätigt, ein Termin erstellt und das Team benachrichtigt. Der Kunde erhält automatisch seine Bestätigungsdetails.',
        },
      ],
    },
  },

  'booking-link': {
    keywords: {
      en: ['booking link', 'appointment link', 'booking page', 'booking URL', 'share booking link', 'appointment booking page'],
      de: ['Buchungslink', 'Terminlink', 'Buchungsseite', 'Terminbuchungsseite', 'Buchungs-URL', 'Termin-URL'],
    },
    useCases: {
      en: [
        'Get the shareable booking link to send to clients',
        'Find your public appointment page URL',
        'Share a direct link where people can book time with you',
      ],
      de: [
        'Den teilbaren Buchungslink abrufen, um ihn an Kunden zu senden',
        'Die URL deiner öffentlichen Terminseite finden',
        'Einen direkten Link teilen, über dem Leute bei dir buchen können',
      ],
    },
    category: 'productivity',
    faq: {
      en: [
        {
          question: 'How do I find my booking link?',
          answer:
            'Your booking link is a unique URL for your appointment page. Share it with anyone so they can pick a time and book directly — no back-and-forth needed.',
        },
        {
          question: 'Can I share the booking link publicly?',
          answer:
            'Yes, the link is designed to be shared. Anyone with the link can see your available time slots and book an appointment.',
        },
      ],
      de: [
        {
          question: 'Wie finde ich meinen Buchungslink?',
          answer:
            'Dein Buchungslink ist eine eindeutige URL für deine Terminseite. Teile sie mit jedem, damit sie einen Zeitraum auswählen und direkt buchen können.',
        },
        {
          question: 'Kann ich den Buchungslink öffentlich teilen?',
          answer:
            'Ja, der Link ist zum Teilen gedacht. Jeder mit dem Link kann deine verfügbaren Zeitslots sehen und einen Termin buchen.',
        },
      ],
    },
  },

  'resource-board': {
      "keywords": {
          "en": [
              "booking board",
              "day view",
              "arrivals",
              "resource map",
              "waitlist",
              "bookings"
          ],
          "de": [
              "Buchungsboard",
              "Tagesansicht",
              "Ankünfte",
              "Ressourcenkarte",
              "Warteliste",
              "Buchungen"
          ],
          "es": [
              "tablero de reservas",
              "vista del día",
              "llegadas",
              "mapa de recursos",
              "lista de espera",
              "reservas"
          ],
          "fr": [
              "tableau des réservations",
              "vue du jour",
              "arrivées",
              "carte des ressources",
              "liste d’attente",
              "réservations"
          ],
          "it": [
              "tabellone prenotazioni",
              "vista giornata",
              "arrivi",
              "mappa risorse",
              "lista d’attesa",
              "prenotazioni"
          ],
          "ro": [
              "tablou rezervări",
              "vedere zi",
              "sosiri",
              "hartă resurse",
              "listă de așteptare",
              "rezervări"
          ]
      },
      "useCases": {
          "en": [
              "Review today’s bookings and resource assignments",
              "Check the waitlist and free resources for a day",
              "View the spatial resource map and current occupancy"
          ],
          "de": [
              "Heutige Buchungen und Ressourcenzuweisungen prüfen",
              "Warteliste und freie Ressourcen eines Tages prüfen",
              "Räumliche Ressourcenkarte und Auslastung ansehen"
          ],
          "es": [
              "Revisar las reservas y recursos del día",
              "Consultar la lista de espera y recursos libres",
              "Ver el mapa espacial y la ocupación actual"
          ],
          "fr": [
              "Consulter les réservations et ressources du jour",
              "Vérifier la liste d’attente et les ressources libres",
              "Voir la carte spatiale et l’occupation actuelle"
          ],
          "it": [
              "Controllare prenotazioni e risorse del giorno",
              "Verificare lista d’attesa e risorse libere",
              "Vedere la mappa spaziale e l’occupazione attuale"
          ],
          "ro": [
              "Verifică rezervările și resursele zilei",
              "Consultă lista de așteptare și resursele libere",
              "Vezi harta spațială și ocuparea curentă"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What does the booking board show?",
                  "answer": "It lists bookings, resource assignments, arrivals, waitlist entries, areas and resources for a chosen day."
              }
          ],
          "de": [
              {
                  "question": "Was zeigt das Buchungsboard?",
                  "answer": "Es listet Buchungen, Ressourcenzuweisungen, Ankünfte, Wartelisteneinträge, Bereiche und Ressourcen für einen gewählten Tag."
              }
          ],
          "es": [
              {
                  "question": "¿Qué muestra el tablero de reservas?",
                  "answer": "Lista reservas, recursos asignados, llegadas, lista de espera, zonas y recursos del día elegido."
              }
          ],
          "fr": [
              {
                  "question": "Que montre le tableau des réservations ?",
                  "answer": "Il liste les réservations, ressources attribuées, arrivées, liste d’attente, zones et ressources du jour choisi."
              }
          ],
          "it": [
              {
                  "question": "Cosa mostra il tabellone prenotazioni?",
                  "answer": "Elenca prenotazioni, risorse assegnate, arrivi, lista d’attesa, aree e risorse del giorno scelto."
              }
          ],
          "ro": [
              {
                  "question": "Ce arată tabloul rezervărilor?",
                  "answer": "Listează rezervările, resursele alocate, sosirile, lista de așteptare, zonele și resursele zilei alese."
              }
          ]
      }
  },
  'booking-create': {
      "keywords": {
          "en": [
              "create booking",
              "book resource",
              "new booking",
              "walk-in"
          ],
          "de": [
              "Buchung anlegen",
              "Ressource buchen",
              "neue Buchung",
              "Walk-in"
          ],
          "es": [
              "crear reserva",
              "reservar recurso",
              "nueva reserva",
              "sin cita"
          ],
          "fr": [
              "créer une réservation",
              "réserver une ressource",
              "nouvelle réservation",
              "sans rendez-vous"
          ],
          "it": [
              "crea prenotazione",
              "prenota risorsa",
              "nuova prenotazione",
              "walk-in"
          ],
          "ro": [
              "creează rezervare",
              "rezervă resursă",
              "rezervare nouă",
              "fără programare"
          ]
      },
      "useCases": {
          "en": [
              "Add a booking for a calling guest",
              "Record a walk-in or phone booking with group size"
          ],
          "de": [
              "Buchung für einen anrufenden Gast anlegen",
              "Walk-in- oder Telefonbuchung mit Gruppengröße erfassen"
          ],
          "es": [
              "Añadir una reserva para un cliente que llama",
              "Registrar una reserva sin cita o por teléfono"
          ],
          "fr": [
              "Ajouter une réservation pour un client au téléphone",
              "Enregistrer une réservation sans rendez-vous ou par téléphone"
          ],
          "it": [
              "Aggiungere una prenotazione per un ospite al telefono",
              "Registrare una prenotazione walk-in o telefonica"
          ],
          "ro": [
              "Adaugă o rezervare pentru un oaspete la telefon",
              "Înregistrează o rezervare fără programare sau telefonică"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "How are resources assigned?",
                  "answer": "The best fitting free resource or combination is allocated automatically, or a specific resource can be chosen when available."
              }
          ],
          "de": [
              {
                  "question": "Wie werden Ressourcen zugewiesen?",
                  "answer": "Die passendste freie Ressource oder Kombination wird automatisch vergeben oder bei Bedarf manuell gewählt."
              }
          ],
          "es": [
              {
                  "question": "¿Cómo se asignan los recursos?",
                  "answer": "Se asigna automáticamente el recurso o combinación libre más adecuada, o se puede elegir uno concreto."
              }
          ],
          "fr": [
              {
                  "question": "Comment les ressources sont-elles attribuées ?",
                  "answer": "La ressource ou combinaison libre la plus adaptée est attribuée automatiquement, ou une ressource précise peut être choisie."
              }
          ],
          "it": [
              {
                  "question": "Come vengono assegnate le risorse?",
                  "answer": "Viene assegnata automaticamente la risorsa o combinazione libera più adatta, oppure se ne può scegliere una specifica."
              }
          ],
          "ro": [
              {
                  "question": "Cum sunt alocate resursele?",
                  "answer": "Resursa sau combinația liberă cea mai potrivită este alocată automat sau poți alege una specifică."
              }
          ]
      }
  },
  'booking-status': {
      "keywords": {
          "en": [
              "booking status",
              "arrived",
              "no-show",
              "complete booking",
              "restore booking"
          ],
          "de": [
              "Buchungsstatus",
              "angekommen",
              "Nichterscheinen",
              "Buchung abschließen",
              "Buchung wiederherstellen"
          ],
          "es": [
              "estado de reserva",
              "llegó",
              "ausencia",
              "completar reserva",
              "restaurar reserva"
          ],
          "fr": [
              "statut de réservation",
              "arrivé",
              "absence",
              "terminer réservation",
              "restaurer réservation"
          ],
          "it": [
              "stato prenotazione",
              "arrivato",
              "assenza",
              "completa prenotazione",
              "ripristina prenotazione"
          ],
          "ro": [
              "stare rezervare",
              "sosit",
              "neprezentare",
              "finalizează rezervarea",
              "restaurează rezervarea"
          ]
      },
      "useCases": {
          "en": [
              "Mark an arriving guest",
              "Mark a no-show or complete a visit",
              "Restore a booking to confirmed"
          ],
          "de": [
              "Einen ankommenden Gast markieren",
              "Nichterscheinen markieren oder Besuch abschließen",
              "Buchung wieder auf bestätigt setzen"
          ],
          "es": [
              "Marcar llegada de un huésped",
              "Marcar ausencia o completar una visita",
              "Restaurar una reserva a confirmada"
          ],
          "fr": [
              "Marquer l’arrivée d’un client",
              "Signaler une absence ou terminer une visite",
              "Remettre une réservation en confirmée"
          ],
          "it": [
              "Segnare l’arrivo di un ospite",
              "Segnare assenza o completare una visita",
              "Ripristinare una prenotazione come confermata"
          ],
          "ro": [
              "Marchează sosirea unui oaspete",
              "Marchează neprezentarea sau finalizează vizita",
              "Restaurează o rezervare la confirmată"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What statuses exist?",
                  "answer": "Bookings can be confirmed, arrived, completed, no-show or cancelled (including pending payment hold)."
              }
          ],
          "de": [
              {
                  "question": "Welche Status gibt es?",
                  "answer": "Buchungen können bestätigt, angekommen, abgeschlossen, nichterschienen oder storniert sein (inklusive ausstehender Anzahlung)."
              }
          ],
          "es": [
              {
                  "question": "¿Qué estados existen?",
                  "answer": "Las reservas pueden estar confirmadas, llegada, completadas, ausentes o canceladas (incluido pago pendiente)."
              }
          ],
          "fr": [
              {
                  "question": "Quels statuts existent ?",
                  "answer": "Une réservation peut être confirmée, arrivée, terminée, absente ou annulée (y compris paiement en attente)."
              }
          ],
          "it": [
              {
                  "question": "Quali stati esistono?",
                  "answer": "Le prenotazioni possono essere confermate, arrivate, completate, assenti o annullate (incluso pagamento in attesa)."
              }
          ],
          "ro": [
              {
                  "question": "Ce stări există?",
                  "answer": "Rezervările pot fi confirmate, sosite, finalizate, neprezentate sau anulate (inclusiv plată în așteptare)."
              }
          ]
      }
  },
  'booking-resources': {
      "keywords": {
          "en": [
              "assign resource",
              "move booking resource",
              "resource combination"
          ],
          "de": [
              "Ressource zuweisen",
              "Buchung umsetzen",
              "Ressourcenkombination"
          ],
          "es": [
              "asignar recurso",
              "mover reserva",
              "combinación de recursos"
          ],
          "fr": [
              "attribuer une ressource",
              "déplacer réservation",
              "combinaison de ressources"
          ],
          "it": [
              "assegna risorsa",
              "sposta prenotazione",
              "combinazione risorse"
          ],
          "ro": [
              "alocă resursă",
              "mută rezervarea",
              "combinație de resurse"
          ]
      },
      "useCases": {
          "en": [
              "Move a booking to preferred resources",
              "Auto-assign the best fitting free resources"
          ],
          "de": [
              "Eine Buchung auf Wunschressourcen verlegen",
              "Passende freie Ressourcen automatisch zuweisen"
          ],
          "es": [
              "Mover una reserva a recursos preferidos",
              "Autoasignar los recursos libres adecuados"
          ],
          "fr": [
              "Déplacer une réservation vers les ressources souhaitées",
              "Attribuer automatiquement les ressources libres"
          ],
          "it": [
              "Spostare una prenotazione su risorse preferite",
              "Assegnare automaticamente le risorse libere"
          ],
          "ro": [
              "Mută o rezervare pe resursele preferate",
              "Alocă automat resursele libere potrivite"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "Can I auto-assign resources?",
                  "answer": "Yes, pass an empty list to let the system choose the best fitting free resources."
              }
          ],
          "de": [
              {
                  "question": "Kann ich Ressourcen automatisch zuweisen?",
                  "answer": "Ja, mit einer leeren Liste wählt das System die passendsten freien Ressourcen."
              }
          ],
          "es": [
              {
                  "question": "¿Puedo autoasignar recursos?",
                  "answer": "Sí, pasa una lista vacía para que el sistema elija los recursos libres más adecuados."
              }
          ],
          "fr": [
              {
                  "question": "Puis-je attribuer automatiquement les ressources ?",
                  "answer": "Oui, passez une liste vide pour que le système choisisse les ressources libres les plus adaptées."
              }
          ],
          "it": [
              {
                  "question": "Posso assegnare automaticamente le risorse?",
                  "answer": "Sì, passa una lista vuota per far scegliere al sistema le risorse libere più adatte."
              }
          ],
          "ro": [
              {
                  "question": "Pot aloca automat resursele?",
                  "answer": "Da, trimite o listă goală pentru ca sistemul să aleagă resursele libere potrivite."
              }
          ]
      }
  },
  'waitlist-join': {
      "keywords": {
          "en": [
              "waitlist",
              "join waitlist",
              "resource waitlist"
          ],
          "de": [
              "Warteliste",
              "auf Warteliste",
              "Ressourcen-Warteliste"
          ],
          "es": [
              "lista de espera",
              "unirse a lista de espera",
              "lista de recursos"
          ],
          "fr": [
              "liste d’attente",
              "rejoindre liste d’attente",
              "liste de ressources"
          ],
          "it": [
              "lista d’attesa",
              "entra in lista d’attesa",
              "lista risorse"
          ],
          "ro": [
              "listă de așteptare",
              "intră pe lista de așteptare",
              "lista de resurse"
          ]
      },
      "useCases": {
          "en": [
              "Offer a waitlist when no resource is free",
              "Capture a guest request for a preferred time"
          ],
          "de": [
              "Warteliste anbieten, wenn keine Ressource frei ist",
              "Gästeanfrage für eine Wunschzeit erfassen"
          ],
          "es": [
              "Ofrecer lista de espera si no hay recurso libre",
              "Registrar la petición de un huésped para una hora"
          ],
          "fr": [
              "Proposer une liste d’attente sans ressource libre",
              "Enregistrer la demande d’un client pour un horaire"
          ],
          "it": [
              "Offrire lista d’attesa se non ci sono risorse libere",
              "Registrare la richiesta di un ospite per un orario"
          ],
          "ro": [
              "Oferă listă de așteptare când nu e resursă liberă",
              "Înregistrează cererea unui oaspete pentru o oră"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "When should a guest join the waitlist?",
                  "answer": "When the desired time is fully booked but a resource may free up later."
              }
          ],
          "de": [
              {
                  "question": "Wann sollte ein Gast auf die Warteliste?",
                  "answer": "Wenn die Wunschzeit ausgebucht ist, aber später eine Ressource frei werden kann."
              }
          ],
          "es": [
              {
                  "question": "¿Cuándo debe unirse un huésped a la lista?",
                  "answer": "Cuando la hora deseada está completa pero puede liberarse un recurso."
              }
          ],
          "fr": [
              {
                  "question": "Quand un client doit-il rejoindre la liste ?",
                  "answer": "Quand l’horaire souhaité est complet mais qu’une ressource peut se libérer."
              }
          ],
          "it": [
              {
                  "question": "Quando un ospite deve entrare in lista?",
                  "answer": "Quando l’orario richiesto è pieno ma una risorsa può liberarsi."
              }
          ],
          "ro": [
              {
                  "question": "Când trebuie un oaspete pe lista de așteptare?",
                  "answer": "Când ora dorită este completă, dar o resursă se poate elibera mai târziu."
              }
          ]
      }
  },
  'waitlist-update': {
      "keywords": {
          "en": [
              "update waitlist",
              "cancel waitlist entry",
              "expire waitlist"
          ],
          "de": [
              "Warteliste aktualisieren",
              "Wartelisteneintrag stornieren",
              "Warteliste ablaufen"
          ],
          "es": [
              "actualizar lista de espera",
              "cancelar entrada de espera",
              "caducar lista de espera"
          ],
          "fr": [
              "mettre à jour liste d’attente",
              "annuler entrée de liste d’attente",
              "expirer liste d’attente"
          ],
          "it": [
              "aggiorna lista d’attesa",
              "annulla voce lista d’attesa",
              "scadenza lista d’attesa"
          ],
          "ro": [
              "actualizează lista de așteptare",
              "anulează intrarea",
              "expiră lista de așteptare"
          ]
      },
      "useCases": {
          "en": [
              "Cancel a waitlist request",
              "Mark a waitlist offer as expired"
          ],
          "de": [
              "Eine Wartelistenanfrage stornieren",
              "Ein Wartelistenangebot als abgelaufen markieren"
          ],
          "es": [
              "Cancelar una solicitud de lista de espera",
              "Marcar una oferta como caducada"
          ],
          "fr": [
              "Annuler une demande de liste d’attente",
              "Marquer une offre comme expirée"
          ],
          "it": [
              "Annullare una richiesta in lista d’attesa",
              "Segnare un’offerta come scaduta"
          ],
          "ro": [
              "Anulează o cerere din lista de așteptare",
              "Marchează o ofertă ca expirată"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "Which waitlist statuses are available?",
                  "answer": "Waiting, offered, cancelled and expired."
              }
          ],
          "de": [
              {
                  "question": "Welche Wartelistenstatus gibt es?",
                  "answer": "Wartend, angeboten, storniert und abgelaufen."
              }
          ],
          "es": [
              {
                  "question": "¿Qué estados de espera existen?",
                  "answer": "En espera, ofrecida, cancelada y caducada."
              }
          ],
          "fr": [
              {
                  "question": "Quels statuts de liste existent ?",
                  "answer": "En attente, proposée, annulée et expirée."
              }
          ],
          "it": [
              {
                  "question": "Quali stati della lista esistono?",
                  "answer": "In attesa, offerta, annullata e scaduta."
              }
          ],
          "ro": [
              {
                  "question": "Ce stări are lista de așteptare?",
                  "answer": "În așteptare, oferită, anulată și expirată."
              }
          ]
      }
  },
  'waitlist-convert': {
      "keywords": {
          "en": [
              "book waitlist guest",
              "convert waitlist",
              "waitlist to booking"
          ],
          "de": [
              "Wartelistengast buchen",
              "Warteliste umwandeln",
              "Warteliste zu Buchung"
          ],
          "es": [
              "reservar huésped en espera",
              "convertir lista de espera",
              "lista a reserva"
          ],
          "fr": [
              "réserver client en attente",
              "convertir liste d’attente",
              "liste vers réservation"
          ],
          "it": [
              "prenota ospite in attesa",
              "converti lista d’attesa",
              "lista in prenotazione"
          ],
          "ro": [
              "rezervă oaspete din lista de așteptare",
              "convertește lista de așteptare",
              "listă în rezervare"
          ]
      },
      "useCases": {
          "en": [
              "Turn a waiting guest into a confirmed booking",
              "Allocate resources from the waitlist"
          ],
          "de": [
              "Einen wartenden Gast in eine bestätigte Buchung umwandeln",
              "Ressourcen aus der Warteliste vergeben"
          ],
          "es": [
              "Convertir un huésped en espera en reserva confirmada",
              "Asignar recursos desde la lista de espera"
          ],
          "fr": [
              "Transformer un client en attente en réservation confirmée",
              "Attribuer des ressources depuis la liste d’attente"
          ],
          "it": [
              "Trasformare un ospite in attesa in prenotazione confermata",
              "Assegnare risorse dalla lista d’attesa"
          ],
          "ro": [
              "Transformă un oaspete în rezervare confirmată",
              "Alocă resurse din lista de așteptare"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "Does converting allocate resources?",
                  "answer": "Yes, the booking uses the same resource allocation and availability checks as other bookings."
              }
          ],
          "de": [
              {
                  "question": "Werden beim Umwandeln Ressourcen vergeben?",
                  "answer": "Ja, die Buchung nutzt dieselbe Ressourcenzuweisung und Verfügbarkeitsprüfung wie andere Buchungen."
              }
          ],
          "es": [
              {
                  "question": "¿Al convertir se asignan recursos?",
                  "answer": "Sí, la reserva usa la misma asignación y comprobación de disponibilidad que otras reservas."
              }
          ],
          "fr": [
              {
                  "question": "La conversion attribue-t-elle des ressources ?",
                  "answer": "Oui, la réservation utilise la même attribution et vérification de disponibilité que les autres."
              }
          ],
          "it": [
              {
                  "question": "La conversione assegna risorse?",
                  "answer": "Sì, la prenotazione usa la stessa assegnazione e verifica disponibilità delle altre."
              }
          ],
          "ro": [
              {
                  "question": "Conversia alocă resurse?",
                  "answer": "Da, rezervarea folosește aceeași alocare și verificare a disponibilității."
              }
          ]
      }
  },
  'resource-layout-get': {
      "keywords": {
          "en": [
              "booking layout",
              "resource list",
              "floor plan",
              "area resources"
          ],
          "de": [
              "Buchungsressourcen",
              "Ressourcenliste",
              "Raumplan",
              "Bereichsressourcen"
          ],
          "es": [
              "configuración de reservas",
              "lista de recursos",
              "plano",
              "recursos por zona"
          ],
          "fr": [
              "configuration réservations",
              "liste des ressources",
              "plan",
              "ressources par zone"
          ],
          "it": [
              "configurazione prenotazioni",
              "elenco risorse",
              "pianta",
              "risorse per area"
          ],
          "ro": [
              "configurație rezervări",
              "listă resurse",
              "plan",
              "resurse pe zonă"
          ]
      },
      "useCases": {
          "en": [
              "Find resource IDs for a booking",
              "Inspect areas, capacities and spatial positions"
          ],
          "de": [
              "Ressourcen-IDs für eine Buchung finden",
              "Bereiche, Kapazitäten und Positionen prüfen"
          ],
          "es": [
              "Encontrar IDs de recursos para una reserva",
              "Revisar zonas, capacidades y posiciones"
          ],
          "fr": [
              "Trouver les IDs de ressources pour une réservation",
              "Vérifier zones, capacités et positions"
          ],
          "it": [
              "Trovare gli ID risorsa per una prenotazione",
              "Controllare aree, capienze e posizioni"
          ],
          "ro": [
              "Găsește ID-urile resurselor pentru o rezervare",
              "Verifică zonele, capacitățile și pozițiile"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What does the booking layout include?",
                  "answer": "Areas and resources with labels, kinds, shapes, rotation, floor levels, capacities, join groups, assigned users, active state and normalized map coordinates."
              }
          ],
          "de": [
              {
                  "question": "Was enthält die Buchungskonfiguration?",
                  "answer": "Bereiche und Ressourcen mit Bezeichnungen, Arten, Formen, Drehung, Etagen, Kapazitäten, Kombinationsgruppen, zugewiesenen Nutzern, Aktivstatus und normalisierten Kartenkoordinaten."
              }
          ],
          "es": [
              {
                  "question": "¿Qué incluye la configuración de reservas?",
                  "answer": "Zonas y recursos con nombres, tipos, formas, rotación, plantas, capacidades, grupos, usuarios asignados, estado activo y coordenadas normalizadas."
              }
          ],
          "fr": [
              {
                  "question": "Que contient la configuration des réservations ?",
                  "answer": "Zones et ressources avec libellés, types, formes, rotation, étages, capacités, groupes, utilisateurs assignés, état actif et coordonnées normalisées."
              }
          ],
          "it": [
              {
                  "question": "Cosa include la configurazione prenotazioni?",
                  "answer": "Aree e risorse con nomi, tipi, forme, rotazione, piani, capienze, gruppi, utenti assegnati, stato attivo e coordinate normalizzate."
              }
          ],
          "ro": [
              {
                  "question": "Ce include configurația rezervărilor?",
                  "answer": "Zone și resurse cu etichete, tipuri, forme, rotație, etaje, capacități, grupuri, utilizatori alocați, stare activă și coordonate normalizate."
              }
          ]
      }
  },
  'resource-layout-upsert': {
      "keywords": {
          "en": [
              "update booking layout",
              "add booking resources",
              "edit resource map",
              "combine resources"
          ],
          "de": [
              "Buchungsressourcen aktualisieren",
              "Ressourcen hinzufügen",
              "Ressourcenkarte bearbeiten",
              "Ressourcen kombinieren"
          ],
          "es": [
              "actualizar configuración",
              "añadir recursos",
              "editar mapa de recursos",
              "combinar recursos"
          ],
          "fr": [
              "mettre à jour configuration",
              "ajouter ressources",
              "modifier carte des ressources",
              "combiner ressources"
          ],
          "it": [
              "aggiorna configurazione",
              "aggiungi risorse",
              "modifica mappa risorse",
              "combina risorse"
          ],
          "ro": [
              "actualizează configurația",
              "adaugă resurse",
              "editează harta resurselor",
              "combină resurse"
          ]
      },
      "useCases": {
          "en": [
              "Add or rename booking resources and areas",
              "Configure combinable resources and spatial positions",
              "Deactivate a resource under maintenance"
          ],
          "de": [
              "Buchungsressourcen und Bereiche hinzufügen oder umbenennen",
              "Kombinierbare Ressourcen und Positionen konfigurieren",
              "Eine Ressource bei Wartung deaktivieren"
          ],
          "es": [
              "Añadir o renombrar recursos y zonas",
              "Configurar recursos combinables y posiciones",
              "Desactivar un recurso en mantenimiento"
          ],
          "fr": [
              "Ajouter ou renommer ressources et zones",
              "Configurer ressources combinables et positions",
              "Désactiver une ressource en maintenance"
          ],
          "it": [
              "Aggiungere o rinominare risorse e aree",
              "Configurare risorse combinabili e posizioni",
              "Disattivare una risorsa in manutenzione"
          ],
          "ro": [
              "Adaugă sau redenumește resurse și zone",
              "Configurează resurse combinabile și poziții",
              "Dezactivează o resursă în mentenanță"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What happens to removed resources?",
                  "answer": "Resources without booking history are deleted; resources with history are deactivated."
              }
          ],
          "de": [
              {
                  "question": "Was passiert mit entfernten Ressourcen?",
                  "answer": "Ressourcen ohne Buchungshistorie werden gelöscht, Ressourcen mit Historie deaktiviert."
              }
          ],
          "es": [
              {
                  "question": "¿Qué pasa con los recursos eliminados?",
                  "answer": "Los recursos sin historial se eliminan; los que tienen historial se desactivan."
              }
          ],
          "fr": [
              {
                  "question": "Que deviennent les ressources supprimées ?",
                  "answer": "Les ressources sans historique sont supprimées ; celles avec historique sont désactivées."
              }
          ],
          "it": [
              {
                  "question": "Cosa succede alle risorse rimosse?",
                  "answer": "Le risorse senza storico vengono eliminate; quelle con storico vengono disattivate."
              }
          ],
          "ro": [
              {
                  "question": "Ce se întâmplă cu resursele eliminate?",
                  "answer": "Resursele fără istoric sunt șterse; cele cu istoric sunt dezactivate."
              }
          ]
      }
  },
  'booking-details': {
      "keywords": {
          "en": [
              "edit booking",
              "change group size",
              "guest details",
              "update booking"
          ],
          "de": [
              "Buchung bearbeiten",
              "Gruppengröße ändern",
              "Gastdaten",
              "Buchung aktualisieren"
          ],
          "es": [
              "editar reserva",
              "cambiar tamaño de grupo",
              "datos del huésped",
              "actualizar reserva"
          ],
          "fr": [
              "modifier réservation",
              "changer taille du groupe",
              "données client",
              "mettre à jour réservation"
          ],
          "it": [
              "modifica prenotazione",
              "cambia dimensione gruppo",
              "dati ospite",
              "aggiorna prenotazione"
          ],
          "ro": [
              "editează rezervarea",
              "schimbă dimensiunea grupului",
              "datele oaspetelui",
              "actualizează rezervarea"
          ]
      },
      "useCases": {
          "en": [
              "Correct a guest name, phone or email",
              "Change group size or special requests and reallocate resources"
          ],
          "de": [
              "Name, Telefon oder E-Mail eines Gastes korrigieren",
              "Gruppengröße oder Sonderwünsche ändern und Ressourcen neu vergeben"
          ],
          "es": [
              "Corregir nombre, teléfono o correo de un huésped",
              "Cambiar tamaño de grupo o peticiones y reasignar recursos"
          ],
          "fr": [
              "Corriger nom, téléphone ou e-mail d’un client",
              "Changer taille du groupe ou demandes et réattribuer les ressources"
          ],
          "it": [
              "Correggere nome, telefono o email di un ospite",
              "Cambiare dimensione gruppo o richieste e riassegnare le risorse"
          ],
          "ro": [
              "Corectează numele, telefonul sau e-mailul",
              "Schimbă dimensiunea grupului sau cererile și realocă resursele"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "Are resources reassigned?",
                  "answer": "Yes, the best fitting free resources are allocated automatically for the updated group size when resources are in use."
              }
          ],
          "de": [
              {
                  "question": "Werden Ressourcen neu vergeben?",
                  "answer": "Ja, die passendsten freien Ressourcen werden für die neue Gruppengröße automatisch vergeben, wenn Ressourcen genutzt werden."
              }
          ],
          "es": [
              {
                  "question": "¿Se reasignan los recursos?",
                  "answer": "Sí, se asignan automáticamente los recursos libres más adecuados para el nuevo tamaño de grupo."
              }
          ],
          "fr": [
              {
                  "question": "Les ressources sont-elles réattribuées ?",
                  "answer": "Oui, les ressources libres les plus adaptées sont attribuées automatiquement pour la nouvelle taille."
              }
          ],
          "it": [
              {
                  "question": "Le risorse vengono riassegnate?",
                  "answer": "Sì, vengono assegnate automaticamente le risorse libere più adatte alla nuova dimensione."
              }
          ],
          "ro": [
              {
                  "question": "Se realocă resursele?",
                  "answer": "Da, resursele libere cele mai potrivite sunt alocate automat pentru noua dimensiune."
              }
          ]
      }
  },
  'resource-blocks-list': {
      "keywords": {
          "en": [
              "resource blocks",
              "area unavailable",
              "maintenance",
              "closure"
          ],
          "de": [
              "Ressourcensperren",
              "Bereich nicht verfügbar",
              "Wartung",
              "Schließung"
          ],
          "es": [
              "bloqueos de recursos",
              "zona no disponible",
              "mantenimiento",
              "cierre"
          ],
          "fr": [
              "blocages de ressources",
              "zone indisponible",
              "maintenance",
              "fermeture"
          ],
          "it": [
              "blocchi risorse",
              "area non disponibile",
              "manutenzione",
              "chiusura"
          ],
          "ro": [
              "blocări resurse",
              "zonă indisponibilă",
              "mentenanță",
              "închidere"
          ]
      },
      "useCases": {
          "en": [
              "Check which resources or areas are blocked",
              "Find the ID of a block to remove it"
          ],
          "de": [
              "Prüfen, welche Ressourcen oder Bereiche gesperrt sind",
              "Die ID einer Sperre zum Entfernen finden"
          ],
          "es": [
              "Ver qué recursos o zonas están bloqueados",
              "Encontrar el ID de un bloqueo para eliminarlo"
          ],
          "fr": [
              "Vérifier quelles ressources ou zones sont bloquées",
              "Trouver l’ID d’un blocage à supprimer"
          ],
          "it": [
              "Controllare quali risorse o aree sono bloccate",
              "Trovare l’ID di un blocco da rimuovere"
          ],
          "ro": [
              "Verifică ce resurse sau zone sunt blocate",
              "Găsește ID-ul unei blocări pentru a o elimina"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What can be blocked?",
                  "answer": "A single resource or a whole booking area can be blocked for any date and time range."
              }
          ],
          "de": [
              {
                  "question": "Was kann gesperrt werden?",
                  "answer": "Eine einzelne Ressource oder ein ganzer Bereich kann für einen beliebigen Zeitraum gesperrt werden."
              }
          ],
          "es": [
              {
                  "question": "¿Qué se puede bloquear?",
                  "answer": "Un recurso o una zona completa puede bloquearse para cualquier rango de fechas y horas."
              }
          ],
          "fr": [
              {
                  "question": "Que peut-on bloquer ?",
                  "answer": "Une ressource ou une zone complète peut être bloquée pour toute plage de dates et d’heures."
              }
          ],
          "it": [
              {
                  "question": "Cosa si può bloccare?",
                  "answer": "Una singola risorsa o un’intera area può essere bloccata per qualsiasi intervallo."
              }
          ],
          "ro": [
              {
                  "question": "Ce se poate bloca?",
                  "answer": "O resursă sau o zonă întreagă poate fi blocată pentru orice interval de date și ore."
              }
          ]
      }
  },
  'resource-block-create': {
      "keywords": {
          "en": [
              "block resource",
              "block area",
              "private event",
              "resource maintenance"
          ],
          "de": [
              "Ressource sperren",
              "Bereich sperren",
              "Privatfeier",
              "Ressourcenwartung"
          ],
          "es": [
              "bloquear recurso",
              "bloquear zona",
              "evento privado",
              "mantenimiento"
          ],
          "fr": [
              "bloquer ressource",
              "bloquer zone",
              "événement privé",
              "maintenance"
          ],
          "it": [
              "blocca risorsa",
              "blocca area",
              "evento privato",
              "manutenzione"
          ],
          "ro": [
              "blochează resursă",
              "blochează zona",
              "eveniment privat",
              "mentenanță"
          ]
      },
      "useCases": {
          "en": [
              "Block a resource for maintenance",
              "Reserve an area for a private event so it cannot be booked"
          ],
          "de": [
              "Eine Ressource wegen Wartung sperren",
              "Einen Bereich für eine Privatfeier sperren"
          ],
          "es": [
              "Bloquear un recurso por mantenimiento",
              "Reservar una zona para un evento privado"
          ],
          "fr": [
              "Bloquer une ressource pour maintenance",
              "Réserver une zone pour un événement privé"
          ],
          "it": [
              "Bloccare una risorsa per manutenzione",
              "Bloccare un’area per un evento privato"
          ],
          "ro": [
              "Blochează o resursă pentru mentenanță",
              "Blochează o zonă pentru un eveniment privat"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What happens if a booking overlaps?",
                  "answer": "The block is rejected while an active booking overlaps the requested time range."
              }
          ],
          "de": [
              {
                  "question": "Was passiert bei überschneidenden Buchungen?",
                  "answer": "Die Sperre wird abgelehnt, solange eine aktive Buchung den Zeitraum überschneidet."
              }
          ],
          "es": [
              {
                  "question": "¿Qué pasa si una reserva se superpone?",
                  "answer": "El bloqueo se rechaza mientras una reserva activa se superponga al intervalo."
              }
          ],
          "fr": [
              {
                  "question": "Que se passe-t-il en cas de chevauchement ?",
                  "answer": "Le blocage est refusé tant qu’une réservation active chevauche la période."
              }
          ],
          "it": [
              {
                  "question": "Cosa succede se una prenotazione si sovrappone?",
                  "answer": "Il blocco viene rifiutato finché una prenotazione attiva si sovrappone."
              }
          ],
          "ro": [
              {
                  "question": "Ce se întâmplă dacă o rezervare se suprapune?",
                  "answer": "Blocarea este respinsă cât timp o rezervare activă se suprapune."
              }
          ]
      }
  },
  'resource-block-delete': {
      "keywords": {
          "en": [
              "unblock resource",
              "remove resource block",
              "resource available again"
          ],
          "de": [
              "Ressource entsperren",
              "Ressourcensperre entfernen",
              "Ressource wieder verfügbar"
          ],
          "es": [
              "desbloquear recurso",
              "eliminar bloqueo",
              "recurso disponible"
          ],
          "fr": [
              "débloquer ressource",
              "supprimer blocage",
              "ressource disponible"
          ],
          "it": [
              "sblocca risorsa",
              "rimuovi blocco",
              "risorsa disponibile"
          ],
          "ro": [
              "deblochează resursă",
              "elimină blocarea",
              "resursă disponibilă"
          ]
      },
      "useCases": {
          "en": [
              "Make a blocked resource or area bookable again",
              "Remove a maintenance block early"
          ],
          "de": [
              "Eine gesperrte Ressource oder einen Bereich wieder buchbar machen",
              "Eine Wartungssperre früher entfernen"
          ],
          "es": [
              "Volver a hacer reservable un recurso o zona",
              "Eliminar antes un bloqueo de mantenimiento"
          ],
          "fr": [
              "Rendre à nouveau réservable une ressource ou zone",
              "Supprimer un blocage de maintenance plus tôt"
          ],
          "it": [
              "Rendere di nuovo prenotabile una risorsa o area",
              "Rimuovere prima un blocco di manutenzione"
          ],
          "ro": [
              "Fă din nou rezervabilă o resursă sau zonă",
              "Elimină mai devreme o blocare de mentenanță"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "What happens after removing a block?",
                  "answer": "Availability checks immediately include the resource or area again."
              }
          ],
          "de": [
              {
                  "question": "Was passiert nach dem Entfernen einer Sperre?",
                  "answer": "Verfügbarkeitsprüfungen berücksichtigen Ressource oder Bereich sofort wieder."
              }
          ],
          "es": [
              {
                  "question": "¿Qué pasa al eliminar un bloqueo?",
                  "answer": "La disponibilidad incluye de nuevo el recurso o la zona de inmediato."
              }
          ],
          "fr": [
              {
                  "question": "Que se passe-t-il après suppression ?",
                  "answer": "La disponibilité inclut immédiatement la ressource ou la zone."
              }
          ],
          "it": [
              {
                  "question": "Cosa succede dopo aver rimosso un blocco?",
                  "answer": "La disponibilità include subito di nuovo risorsa o area."
              }
          ],
          "ro": [
              {
                  "question": "Ce se întâmplă după eliminarea blocării?",
                  "answer": "Disponibilitatea include imediat resursa sau zona."
              }
          ]
      }
  },
  'booking-report': {
      "keywords": {
          "en": [
              "booking report",
              "guests report",
              "no-show rate",
              "occupancy report",
              "booking stats"
          ],
          "de": [
              "Buchungsbericht",
              "Gästeauswertung",
              "No-Show-Quote",
              "Auslastung",
              "Buchungsstatistik"
          ],
          "es": [
              "informe de reservas",
              "informe de huéspedes",
              "tasa de ausencia",
              "ocupación",
              "estadísticas"
          ],
          "fr": [
              "rapport de réservation",
              "rapport clients",
              "taux d’absence",
              "occupation",
              "statistiques"
          ],
          "it": [
              "report prenotazioni",
              "report ospiti",
              "tasso assenze",
              "occupazione",
              "statistiche"
          ],
          "ro": [
              "raport rezervări",
              "raport oaspeți",
              "rată neprezentare",
              "ocupare",
              "statistici"
          ]
      },
      "useCases": {
          "en": [
              "Review bookings, guests, no-shows and cancellations for a date range",
              "See which booking periods and sources bring the most guests"
          ],
          "de": [
              "Buchungen, Gäste, No-Shows und Stornierungen für einen Zeitraum prüfen",
              "Sehen, welche Zeiträume und Quellen die meisten Gäste bringen"
          ],
          "es": [
              "Revisar reservas, huéspedes, ausencias y cancelaciones por fecha",
              "Ver qué periodos y fuentes traen más huéspedes"
          ],
          "fr": [
              "Consulter réservations, clients, absences et annulations sur une période",
              "Voir quelles périodes et sources amènent le plus de clients"
          ],
          "it": [
              "Controllare prenotazioni, ospiti, assenze e cancellazioni",
              "Vedere quali periodi e fonti portano più ospiti"
          ],
          "ro": [
              "Verifică rezervări, oaspeți, neprezentări și anulări",
              "Vezi ce perioade și surse aduc cei mai mulți oaspeți"
          ]
      },
      "category": "productivity",
      "faq": {
          "en": [
              {
                  "question": "How is occupancy calculated?",
                  "answer": "Allocated resource minutes are compared with active resources times open booking minutes for the selected range."
              }
          ],
          "de": [
              {
                  "question": "Wie wird die Auslastung berechnet?",
                  "answer": "Belegte Ressourcenminuten werden mit aktiven Ressourcen mal geöffneten Buchungsminuten im gewählten Zeitraum verglichen."
              }
          ],
          "es": [
              {
                  "question": "¿Cómo se calcula la ocupación?",
                  "answer": "Los minutos de recursos asignados se comparan con recursos activos por minutos abiertos del periodo."
              }
          ],
          "fr": [
              {
                  "question": "Comment l’occupation est-elle calculée ?",
                  "answer": "Les minutes de ressources attribuées sont comparées aux ressources actives fois les minutes ouvertes de la période."
              }
          ],
          "it": [
              {
                  "question": "Come si calcola l’occupazione?",
                  "answer": "I minuti di risorse assegnati sono confrontati con risorse attive per minuti aperti del periodo."
              }
          ],
          "ro": [
              {
                  "question": "Cum se calculează ocuparea?",
                  "answer": "Minutele de resurse alocate sunt comparate cu resursele active ori minutele deschise ale perioadei."
              }
          ]
      }
  },
}
