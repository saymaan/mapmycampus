// ✅ Replace with your Firebase project config (from Firebase Console)
const firebaseConfig = {
  apiKey: "YOUR-API-KEY",
  authDomain: "YOUR-PROJECT.firebaseapp.com",
  projectId: "YOUR-PROJECT-ID",
  storageBucket: "YOUR-PROJECT.appspot.com",
  messagingSenderId: "SENDER-ID",
  appId: "APP-ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// ------------------- LOGIN -------------------
function login(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("✅ Login successful!");
      window.location.href = "home.html";
    })
    .catch(err => alert("❌ " + err.message));
}

// ------------------- SIGNUP -------------------
function signup(e) {
  e.preventDefault();
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("✅ Signup successful!");
      window.location.href = "home.html";
    })
    .catch(err => alert("❌ " + err.message));
}

// ------------------- LOGOUT -------------------
function logout() {
  auth.signOut()
    .then(() => {
      alert("✅ Logged out!");
      window.location.href = "index.html";
    })
    .catch(err => alert("❌ " + err.message));
}