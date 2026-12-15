// Firebase connection for SkillBridge
const firebaseConfig = {
  apiKey: "AIzaSyAq8wtKeWYuDlUO1NggXdw9uavbc6T4lcs",
  authDomain: "skillbridge-mvp-95109.firebaseapp.com",
  projectId: "skillbridge-mvp-95109",
  storageBucket: "skillbridge-mvp-95109.firebasestorage.app",
  messagingSenderId: "907384501288",
  appId: "1:907384501288:web:b16de04224db585778711d"
};

firebase.initializeApp(firebaseConfig);
window.auth = firebase.auth();
window.db = firebase.firestore();