const http = require('http');
const app = require('./src/app');
const sequelize = require('./src/config/database');
const { error } = require('console');
// Import du fichier index.js qui contient tous les modèles avec leurs associations
const { User, Member, Family, Treatment, Reminder, History, Invitation } = require('./src/models/index');

sequelize.sync({ force: true })

const PORT = 3000 ;

const server = http.createServer(app);

sequelize.authenticate()
.then(()=>{
    console.log("connection reussi")
    return sequelize.sync({ force: true });


})
.then(()=>{
    console.log('📦 Synchronisation des modèles réussie !')
    server.listen(PORT,()=> {
    console.log(`server tourne sur http://localhost:${PORT}`)
})

}).catch((error)=>{
    console.error('erreur de connction:',error);
})
