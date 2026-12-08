// Collegamento dell'app al progetto Firebase "investimenti-fd".
// Sostituisci le righe da "const firebaseConfig = {" fino a "};" con quelle copiate
// da Firebase (Impostazioni progetto → Le tue app). Non è una password: la sicurezza
// la fanno le regole di Firestore.
const firebaseConfig = {
  apiKey: "AIzaSyBLFDQtM1OC-p2PtCvHPtcgY0kGkEnc3Xo",
  authDomain: "longterminvestments-a53d0.firebaseapp.com",
  projectId: "longterminvestments-a53d0",
  storageBucket: "longterminvestments-a53d0.firebasestorage.app",
  messagingSenderId: "344638971137",
  appId: "1:344638971137:web:6b142808a0e6b706ebcf00"
};


// Unico account che può entrare (deve essere uguale a quello in firestore.rules).
const EMAIL_AUTORIZZATA = "franz.delfa@gmail.com";
