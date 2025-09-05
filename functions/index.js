const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();

// URL type function thats envokes

exports.helloworld = functions.https.onRequest((request, response) => {
  response.send("hello from firebase");
});

// created a new collection userdata and store userid,name in doc
exports.newUser = functions.firestore
  .document(`/users/{userid}`)
  .oncreate(async (context, data) => {
    var userid = context.params.userid;
    return db
      .collection("userData")
      .doc(userid)
      .set({
        uid: userid,
        name: "muhammad",
      })
      .then((doc) => {
        console.log("new user created", doc.id);
      });
  });

// Firestore Trigger Functions
// These run when data in Firestore changes (create, update, delete).

exports.user = functions.firestore
  .document(`/user{userid}`)
  .oncreate((snap, context) => {
    const newuser = snap.data;
    console.log("new user added", newuser);
    return null;
  });

// Authentication Trigger Functions
// Triggered when users sign up, delete accounts, etc.

exports.userauth = functions.auth.user().oncreate((user) => {
  console.log("new user logged in", user.email);
  return null;
});
exports.userauth = functions.auth.user().ondelete((user) => {
  console.log("user deleted", user.email);
  return null;
});

// Storage Trigger Functions
// Triggered when files are uploaded/deleted in Firebase Storage.

exports.uploadFile = functions.storage.object.onFinalize((object) => {
  console.log("file uploaded", object.name);
  return null;
});

// Realtime Database Trigger Functions
// Triggered when Realtime Database data changes.

exports.ondataAdded = functions.database
  .ref(`/message/{pushId}`)
  .oncreate((snapshot, context) => {
    const newMessage = snapshot.val();
    console.log("new message added", newMessage);
    return null;
  });

  exports.scheduledTask=functions.pubsub.schedule("on every 24 hours").onRun((context)=>{
    console.log("Running a scheduled task once a day")
    // context object usually has:
    // timestamp → When the event was triggered (ISO string).
    // eventId → Unique ID of the event.
    // resource → The Pub/Sub topic resource that triggered it.
    // (sometimes) eventType → What kind of event triggered it.
    return null
  })

// Pub/Sub (Messaging) Functions
// Triggered by Google Cloud Pub/Sub messages.

  exports.onMessagePublished=functions.pubsub.topic("my topic").publish((message)=>{
    console.log("Message received:",message.json)
    return null
  })