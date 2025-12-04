const express = require("express");
const app = express();

app.use(express.json());


app.use(express.urlencoded({ extended: true }));

const userRoute = require('./routes/userRoute');
app.use('/users', userRoute);

const treatmentRoute = require('./routes/treatmentRoute');
app.use('/treatments', treatmentRoute);

const reminderRoute = require('./routes/reminderRoute');
app.use('/reminders', reminderRoute);

const historyRoute = require('./routes/historyRoute');
app.use('/histories', historyRoute); 

const familyMemberRoutes = require('./routes/familyMemberRoute');
app.use('/familyMembers',familyMemberRoutes);

const familyRoute = require('./routes/familyRoute');
app.use('/families', familyRoute);

const invitationRoute = require('./routes/invitationRoute');
app.use('/invitations', invitationRoute);

const memberRoute = require('./routes/memberRoute');
app.use('/members',memberRoute);



app.get('/', (req, res) => {
    res.send('hello');
});

module.exports = app;
