// Réglages de l'appli d'essai de flash.
window.FLASH_CONFIG = {
  artiste: "SweetDollaTatts",
  studio: "Bigg Studio",
  insta: "",      // ex. "@sweetdollatatts" : ajouté à la signature des photos
  reserver: "",   // lien de réservation, ex. "https://ig.me/m/sweetdollatatts"
  importClient: false, // true = les clients peuvent aussi essayer leur propre dessin

  // Dépôt GitHub qui héberge l'appli (utilisé par l'espace admin)
  github: { owner: "Julioalaprod", repo: "Julioalaprod.github.io" },

  // Snap Camera Kit (page snap.html)
  snap: {
    apiToken: "eyJhbGciOiJIUzI1NiIsImtpZCI6IkNhbnZhc1MyU0hNQUNQcm9kIiwidHlwIjoiSldUIn0.eyJhdWQiOiJjYW52YXMtY2FudmFzYXBpIiwiaXNzIjoiY2FudmFzLXMyc3Rva2VuIiwibmJmIjoxNzk2OTIwMDYwLCJzdWIiOiIzZDBjYzc2OS1mNjA1LTQ0MDktYTgyYy04ZWE0ZTk5NDczZTl-U1RBR0lOR35iYzI4N2MyZi0wMjRkLTQ4MjAtOTM2NC02NWM1ZTc1NzA0NTAifQ.DDHHax5lRB6_SYx8u_IxQEqXTnLoijvdEGcBKsdBdmI",   // token Staging (tests)
    appId: "c627566c-3f10-4fb5-966c-b520f2b4689f",
    groupes: ["ff79c02b-387c-408e-85d0-4778593f68b0"]  // groupes de filtres à charger
  }
};
