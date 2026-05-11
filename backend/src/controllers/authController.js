const jwt = require('jsonwebtoken');
const Resident = require('../models/Resident');

const generateToken = (resident) => {
  return jwt.sign(
    {
      id: resident._id,
      email: resident.email,
      role: resident.role,
      name: resident.name
    },
    process.env.JWT_SECRET || 'seu_secret_key',
    { expiresIn: '7d' }
  );
};

const register = async (req, res) => {
  try {
    const { name, email, phone, apartment, password, passwordConfirm } = req.body;

    // Validações
    if (!name || !email || !apartment || !password || !passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: 'Todos os campos são obrigatórios'
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        message: 'As senhas não conferem'
      });
    }

    // Verificar se email já existe
    const existingResident = await Resident.findOne({ email });
    if (existingResident) {
      return res.status(400).json({
        success: false,
        message: 'Email já registrado'
      });
    }

    // Criar novo morador
    const resident = new Resident({
      name,
      email,
      phone: phone || '',
      apartment,
      password,
      role: 'morador'
    });

    await resident.save();

    const token = generateToken(resident);

    res.status(201).json({
      success: true,
      message: 'Cadastro realizado com sucesso',
      token,
      resident: resident.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao registrar morador',
      error: error.message
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email e senha são obrigatórios'
      });
    }

    const resident = await Resident.findOne({ email });
    
    if (!resident) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha incorretos'
      });
    }

    if (!resident.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Conta desativada'
      });
    }

    const isPasswordValid = await resident.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha incorretos'
      });
    }

    const token = generateToken(resident);

    res.status(200).json({
      success: true,
      message: 'Login realizado com sucesso',
      token,
      resident: resident.toJSON()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao fazer login',
      error: error.message
    });
  }
};

const verifyToken = (req, res) => {
  try {
    const resident = req.user;
    res.status(200).json({
      success: true,
      resident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao verificar token'
    });
  }
};

module.exports = {
  register,
  login,
  verifyToken,
  generateToken
};
