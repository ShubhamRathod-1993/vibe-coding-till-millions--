import jwt from 'jsonwebtoken';
import config from '../config';

interface UserPayload {
  id: string;
  email: string;
  username: string | null;
  role: string;
}

export const generateTokens = (user: { id: string; email: string; username: string | null; role: string }) => {
  const accessToken = jwt.sign(
    { id: user.id, email: user.email, username: user.username, role: user.role },
    config.jwt.secret as jwt.Secret,
    { expiresIn: config.jwt.expiresIn as jwt.SignOptions['expiresIn'] }
  );

  const refreshToken = jwt.sign(
    { id: user.id },
    config.refreshToken.secret as jwt.Secret,
    { expiresIn: config.refreshToken.expiresIn as jwt.SignOptions['expiresIn'] }
  );

  return { accessToken, refreshToken };
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.jwt.secret as jwt.Secret) as UserPayload;
};
