const User = require('../models/user')

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll()
    res.json(users)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const createUser = async (req, res) => {
  try {
    const { firstname, lastname, email, password, role } = req.body

    if (!firstname || !lastname || !email || !password) {
      return res.status(400).json({ message: 'Tous les champs sont obligatoires.' })
    }

    const newUser = await User.create({
      firstname,
      lastname,
      email,
      password,
      role: role || 'Admin'
    })

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      user: newUser
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id)

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' })
    }

    res.json(user)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const updateUser = async (req, res) => {
  try {
    const { firstname, lastname, email, role } = req.body
    const user = await User.findByPk(req.params.id)

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' })
    }

    await user.update({ firstname, lastname, email, role })

    res.json({
      message: 'Utilisateur mis à jour avec succès',
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id)

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' })
    }

    await user.destroy()

    res.json({ message: 'Utilisateur supprimé avec succès' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

module.exports = {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser
}
