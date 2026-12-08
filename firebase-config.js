// Collegamento dell'app al progetto Firebase "investimenti-fd".
// Sostituisci le righe da "const firebaseConfig = {" fino a "};" con quelle copiate
// da Firebase (Impostazioni progetto → Le tue app). Non è una password: la sicurezza
// la fanno le regole di Firestore.
const firebaseConfig = {
  apiKey: "INCOLLA-QUI",
  authDomain: "INCOLLA-QUI",
  projectId: "INCOLLA-QUI",
  storageBucket: "INCOLLA-QUI",
  messagingSenderId: "INCOLLA-QUI",
  appId: "INCOLLA-QUI"
};

// Unico account che può entrare (deve essere uguale a quello in firestore.rules).
const EMAIL_AUTORIZZATA = "franz.delfa@gmail.com";
