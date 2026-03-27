const express = require('express');
const admin = require('firebase-admin');

const app = express();
const PORT = process.env.PORT || 3000;

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

app.get('/approve', async (req, res) => {
  const docId = req.query.id;
  if (!docId) return res.status(400).send('Missing ID');
  try {
    await db.collection('requests').doc(docId).update({ status: 'approved' });
    res.send('<h1 style="color:green;text-align:center;margin-top:100px">✅ Appointment Approved!</h1>');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

app.get('/reject', async (req, res) => {
  const docId = req.query.id;
  if (!docId) return res.status(400).send('Missing ID');
  try {
    await db.collection('requests').doc(docId).update({ status: 'rejected' });
    res.send('<h1 style="color:red;text-align:center;margin-top:100px">❌ Appointment Rejected!</h1>');
  } catch (err) {
    res.status(500).send('Error: ' + err.message);
  }
});

app.listen(PORT, () => console.log('Server running on port ' + PORT));
