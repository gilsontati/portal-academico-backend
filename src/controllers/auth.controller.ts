import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/user';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: 'Email ou palavra-passe incorrectos'
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Email ou palavra-passe incorrectos'
            });
        }

        // Criar sessão
        req.session.userId = user._id.toString()

        req.session.save((error) => {
            if (error) {
                return res.status(500).json({
                    message: 'Erro ao criar sessão'
                });
            }

            return res.status(200).json({
                message: 'Login realizado com sucesso',
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Erro ao realizar login'
        });
    }
}


export const register = async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;
  
      // Verificar se o email já está registado
      const existingUser = await User.findOne({ email });
  
      if (existingUser) {
        return res.status(409).json({
          message: 'Este email já está registado'
        });
      }
  
      // Encriptar a palavra-passe
      const hashedPassword = await bcrypt.hash(password, 10);
  
      // Criar utilizador
      const user = await User.create({
        name,
        email,
        password: hashedPassword
      });
  
      return res.status(201).json({
        message: 'Utilizador criado com sucesso',
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      });
  
    } catch (error) {
      return res.status(500).json({
        message: 'Erro ao criar utilizador'
      });
    }
  };


  export const me = async (req: Request, res: Response) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Não autenticado.'
            });
        }

        const user = await User.findById(req.session.userId)
            .select('-password');

        if (!user) {
            return res.status(401).json({
                message: 'Utilizador não encontrado.'
            });
        }

        return res.status(200).json({ user });

    } catch (error) {
        return res.status(500).json({
            message: 'Erro ao verificar autenticação.'
        });
    }
};