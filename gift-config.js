/*
  Fill these in yourselves (see README, "Honeymoon page").
  Everything here is shown publicly on the page, so only put what guests should see.

  supabaseUrl / supabaseKey: Supabase > Project Settings > API.
    Use the "Project URL" and the public key ("publishable" or "anon public").
    NEVER paste the "service_role" / "secret" key here.
    While these are empty the page runs in demo mode: it works, but nothing is saved.

  payment: whatever you leave empty ("") is simply not shown. A bank account is shown
  only once its IBAN is filled in.
*/
window.SM_GIFT_CONFIG = {
  supabaseUrl: "https://ejnpanbanonswwdvntco.supabase.co",
  supabaseKey: "sb_publishable_l7J__fexgrUYMPr8DQok6w_UEFy-pJx",

  payment: {
    // Bank transfer in euros
    eur: {
      holder: "Sandra Palau Montava",
      iban: "ES39 0128 0061 1601 0004 2661",
      bic: "BKBKESMMXXX"
    },
    // Bank transfer in Swiss francs
    chf: {
      holder: "Massimo Toscanelli",
      iban: "CH90 0840 1000 0705 4689 4",
      bic: "MIGRCHZZXXX"
    },
    revolut: "https://revolut.me/max_186",
    paypal: ""
  }
};
