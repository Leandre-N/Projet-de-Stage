const User = require('../models/user')

const getAllUsers = async(req,res)=>{
    try{
        const users = await User.findAll();
        res.json(users)
    }catch(error){
        res.status(500).json({
            error:error.message
        })
    }
};

const createUser = async(req,res)=>{
    try{
        const {name, email, password, role}= req.body;
        if(!name || !email || !password) {
            return res.status(404).json({message: 'name, email et password sont obligatoire'});
        }
        
        const newUser = await User.create({
            name,
            email,
            password,
            role: role || 'patient'
        });
        res.status(201).json({
            message: 'Utilsateur créé avecc succès',
            user:newUser
        });
    } catch(error){
        res.status(500).json({error: error.message});
    } 
};

const getUserById = async(req,res)=> {
    try{
        const users = await User.findByPk(req.params.id);
        if (!users){
            return res.status(404).json({message: 'Utilisateur non trouvé'});
        }
        res.json(users);
    } catch(error){
        res.status(500).json({error: error.message});
    }
};

const updateUser = async(req,res)=>{
    try{
        const {name,email, role}= req.body;
        const users = await User.findByPk(req.params.id);
        if (!users){
            return res.status(404).json({message: 'Utilisateur non trouvé'});
        }
        await users.update({ name, email, role});
        res.json({
            message:'Utilisateur mis a jour avec succes',
            users
        });
    } catch(error){
       res.status(500).json({error: error.message});
    }
};

const deleteUser = async(req, res)=> {
    try{
        const users = await User.findByPk(req.params.id);
        if(!users) {
            return res.status(404).json({message: 'Utilisateur non trouvé'});
        }
        await users.destroy();
        res.json({ message:'Utilisateur delete avec succes'});
    } catch(error){
       res.status(500).json({error: error.message});
    }
};

module.exports={getAllUsers,createUser,getUserById,updateUser,deleteUser};