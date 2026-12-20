/**
 * File centralizzato con tutti i contenuti del sito del matrimonio di Irene & Davide.
 * Modifica i valori qui sotto per personalizzare orari, indirizzi precisi,
 * tappe della giornata, coordinate bancarie e testi senza toccare i componenti.
 */

export const weddingData = {
  // Informazioni principali della coppia
  couple: {
    partnerOne: 'Irene',
    partnerTwo: 'Davide',
    monogram: 'I & D',
    hashtag: '#IreneEDavide2027',
  },

  // Data e orario dell'evento (usati sia per la visualizzazione sia per il countdown)
  date: {
    display: '26 Giugno 2027',
    weekday: 'Sabato',
    time: 'Ore 18:00',
    location: "Front'e Mari Pistis",
    city: 'Pistis · Costa Verde, Sardegna',
    // Formato ISO 8601 con fuso orario italiano (+02:00 in estate)
    iso: '2027-06-26T18:00:00+02:00',
  },

  // Voci del menu di navigazione in alto
  navigation: [
    { label: 'Dettagli', href: '#dettagli' },
    { label: 'Programma', href: '#programma' },
    { label: 'Regalo', href: '#regalo' },
    { label: 'RSVP', href: '#rsvp' },
  ],

  // Sezione Hero (apertura)
  hero: {
    eyebrow: 'Ci sposiamo!',
    welcomeMessage:
      'Ci piacerebbe condividere questa giornata con voi, tra le onde della Costa Verde, il tramonto di Pistis e una nuova rotta da remare insieme.',
    imageAlt: 'Illustrazione ad acquerello di Irene e Davide in canoa al tramonto sul mare della Sardegna',
    ctaPrimary: 'Conferma presenza',
    ctaSecondary: 'Scopri i dettagli',
    countdownLabels: {
      days: 'Giorni',
      hours: 'Ore',
      minutes: 'Minuti',
      seconds: 'Secondi',
      passed: 'Il grande giorno è arrivato!',
    },
  },

  // Sezione Cerimonia e Ricevimento
  events: {
    eyebrow: 'Quando e dove',
    title: 'Cerimonia & Ricevimento',
    subtitle: 'Vi aspettiamo in Costa Verde per celebrare insieme davanti al mare di Pistis.',
    mapButtonLabel: 'Apri su Google Maps',
    items: [
      {
        id: 'cerimonia',
        type: 'Cerimonia',
        time: 'Ore 18:00',
        venue: "Front'e Mari Pistis",
        address: 'Pistis, Costa Verde — Arbus (SU), Sardegna',
        note: 'Vi consigliamo di arrivare con qualche minuto di anticipo per godervi l’atmosfera prima dell’inizio.',
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Front%27e+Mari+Pistis+Sardegna",
      },
      {
        id: 'ricevimento',
        type: 'Ricevimento',
        time: 'A seguire',
        venue: "Front'e Mari Pistis",
        address: 'Pistis, Costa Verde — Arbus (SU), Sardegna',
        note: 'Dettagli su parcheggio o eventuale spostamento da confermare e aggiornare in weddingData.js.',
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Front%27e+Mari+Pistis+Sardegna",
      },
    ],
  },

  // Sezione Programma della giornata (4 tappe indicative)
  timeline: {
    eyebrow: 'La giornata',
    title: 'Programma',
    subtitle: 'Una traccia indicativa dei momenti che vivremo insieme tra mare e tramonto.',
    steps: [
      {
        time: '18:00',
        title: 'Cerimonia',
        description: 'Accoglienza degli ospiti e celebrazione del nostro sì davanti al mare di Pistis.',
        icon: 'rings',
      },
      {
        time: '19:00',
        title: 'Aperitivo al tramonto',
        description: 'Brindisi di benvenuto mentre il sole scende sulle acque della Costa Verde.',
        icon: 'sunset',
      },
      {
        time: '20:30',
        title: 'Cena',
        description: 'Un momento conviviale tra sapori di Sardegna, risate e buona compagnia.',
        icon: 'utensils',
      },
      {
        time: '22:30',
        title: 'Taglio della torta & Festa',
        description: 'Dolci, brindisi finale e musica sotto le stelle per festeggiare insieme.',
        icon: 'music',
      },
    ],
  },

  // Sezione Regalo / Viaggio di nozze
  gift: {
    eyebrow: 'Pensiero',
    title: 'Viaggio di nozze',
    description:
      'La vostra presenza è il regalo più bello che potessimo desiderare. Dopo tante calette scoperte in canoa in giro per la Sardegna, se vi fa piacere accompagnarci nella nostra prossima avventura, potete contribuire qui.',
    accountHolderLabel: 'Intestato a',
    accountHolder: 'Irene e Davide',
    bankLabel: 'Banca',
    bankName: 'Banca Esempio Italia',
    ibanLabel: 'IBAN',
    iban: 'IT60 X054 2811 1010 0000 0123 456',
    reasonLabel: 'Causale',
    reason: 'Regalo di nozze Irene e Davide',
    copyButton: 'Copia IBAN',
    copiedButton: 'Copiato!',
    note: 'IBAN segnaposto da sostituire con le coordinate reali in src/data/weddingData.js.',
  },

  // Sezione RSVP (conferma presenza)
  rsvp: {
    eyebrow: 'Conferma presenza',
    title: 'RSVP',
    subtitle: 'È gradita conferma entro il 15 Maggio 2027, per organizzare al meglio questa giornata insieme.',
    deadline: '15 Maggio 2027',
    labels: {
      fullName: 'Nome e Cognome',
      fullNamePlaceholder: 'Es. Anna Verdi',
      attendance: 'Parteciperai?',
      yesOption: 'Sì, ci sarò',
      noOption: 'Purtroppo no',
      guests: 'Numero ospiti (incluso te)',
      allergies: 'Allergie o intolleranze alimentari',
      allergiesPlaceholder: 'Es. celiachia, intolleranza al lattosio, vegetariano… (facoltativo)',
      submit: 'Invia conferma',
    },
    validation: {
      fullNameRequired: 'Inserisci il tuo nome e cognome.',
      attendanceRequired: 'Seleziona se parteciperai all’evento.',
    },
    confirmation: {
      attendingTitle: 'Grazie di cuore!',
      attendingMessage:
        'Abbiamo registrato localmente la tua conferma di presenza. Non vediamo l’ora di festeggiare insieme a Pistis!',
      decliningTitle: 'Ci dispiace che non potrai esserci',
      decliningMessage:
        'Grazie per averci avvisato. Ti porteremo con noi nel pensiero in questa giornata speciale.',
      localNotice: 'Nota: questa conferma è salvata solo localmente in questa schermata di anteprima.',
      resetButton: 'Invia un’altra risposta',
    },
  },

  // Footer
  footer: {
    message: 'Con amore, vi aspettiamo in Costa Verde per remare insieme verso questa nuova avventura.',
    note: "Front'e Mari Pistis · 26 Giugno 2027",
  },
}
