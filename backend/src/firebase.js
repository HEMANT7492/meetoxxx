const admin = require("firebase-admin");

const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});


// const message = {
//     notification: {
//         title: '$FooCorp up 1.43% on the day',
//         body: '$FooCorp gained 11.80 points to close at 835.67, up 1.43% on the day.'
//     },
//     data: {
//         score: '850',
//         time: '2:45'
//     }
// };

// Send a message to devices subscribed to the combination of topics
// specified by the provided condition.

const sendMessageToTopic = (topic, message) => {
    admin.messaging().sendToTopic(topic, message)
        .then((response) => {
            // Response is a message ID string.
            console.log('Successfully sent message:', response);
        })
        .catch((error) => {
            console.log('Error sending message:', error);
        });
}



module.exports = {
    sendMessageToTopic
}

