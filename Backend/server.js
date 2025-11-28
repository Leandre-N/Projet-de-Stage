const http = require('http');
const app = require('./src/app');
const sequelize = require('./src/config/database');
const { error } = require('console');
const User = require('./src/models/user')
const Treatment = require('./src/models/treatment');
const Reminder = require('./src/models/reminder');
const History = require('./src/models/history');
const FamilyMember = require('./src/models/familyMember')
const Family = require('./src/models/family')
const Member = require('./src/models/member')
const Invitation = require('./src/models/invitation')


const PORT = 3000 ;


const server = http.createServer(app);


sequelize.authenticate()
.then(()=>{
    console.log("connection reussi")
    return sequelize.sync({ force: true})
})
.then(()=>{
    console.log('📦 Synchronisation des modèles réussie !')
    server.listen(PORT,()=> {
    console.log(`server tourne sur http://localhost:${PORT}`)
})

}).catch((error)=>{
    console.error('erreur de connction:',error);
})
