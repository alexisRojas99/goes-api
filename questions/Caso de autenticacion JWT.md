# Sección 2: Resolución de Casos y Arquitectura

## 2.1 – Caso: Autenticación

**Describe cómo implementarías un sistema de autenticación simple (registro, login, logout) usando JWT.**

### Implementación de sistema de autenticación con JWT

Para implementar un sistema de autenticación usando JWT (JSON Web Tokens) en Node.js con TypeScript y Express, necesitamos seguir estos pasos principales:

1. Configurar el entorno y las dependencias
2. Crear modelos y esquemas para los usuarios
3. Implementar las rutas y controladores para registro, login y logout
4. Establecer middleware para protección de rutas
5. Manejar la expiración y renovación de tokens

A continuación, se detalla cada aspecto con explicaciones y código.

### ¿Qué rutas necesitas?

Para un sistema de autenticación básico, necesitamos las siguientes rutas:

```typescript
// src/routes/auth.routes.ts
import { Router } from "express";
import {
  register,
  login,
  logout,
  refreshToken,
} from "../controllers/auth.controller";
import { authenticateJWT } from "../middleware/auth.middleware";

const router = Router();

// Rutas públicas
router.post("/register", register);
router.post("/login", login);

// Rutas que requieren autenticación
router.post("/logout", authenticateJWT, logout);
router.post("/refresh-token", refreshToken);

export default router;
```

**Explicación:**

- `/register`: Para crear nuevas cuentas de usuario
- `/login`: Para autenticar usuarios y emitir tokens JWT
- `/logout`: Para invalidar tokens (requiere autenticación)
- `/refresh-token`: Para renovar tokens JWT antes de que expiren

Estas rutas se conectarían a controladores que manejan la lógica de negocio específica para cada operación.

### ¿Cómo protegerías rutas privadas?

Las rutas privadas se protegen mediante un middleware de autenticación que verifica la validez del token JWT. Este middleware se puede aplicar a rutas individuales o a grupos de rutas.

```typescript
// src/middleware/auth.middleware.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

interface TokenPayload {
  id: string;
  email: string;
  iat: number;
  exp: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export const authenticateJWT = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as TokenPayload;

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ message: "Token expired" });
    }

    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: "Invalid token" });
    }

    return res.status(500).json({ message: "Internal server error" });
  }
};
```

**Explicación:**

1. El middleware extrae el token JWT del encabezado `Authorization`
2. Verifica la validez del token usando la clave secreta
3. Si el token es válido, busca el usuario en la base de datos
4. Adjunta el usuario al objeto `request` para uso en controladores posteriores
5. Si hay algún problema (token inválido, expirado, etc.), devuelve un error apropiado

Para aplicar este middleware a todas las rutas privadas, puedes crear un router separado:

```typescript
// src/routes/protected.routes.ts
import { Router } from "express";
import { authenticateJWT } from "../middleware/auth.middleware";
import { getProfile, updateProfile } from "../controllers/user.controller";

const router = Router();

// Aplicar el middleware a todas las rutas en este router
router.use(authenticateJWT);

router.get("/profile", getProfile);
router.put("/profile", updateProfile);

export default router;
```

### ¿Cómo manejarías la expiración del token?

La expiración de tokens es crucial para la seguridad. Un buen enfoque es utilizar dos tipos de tokens:

1. **Access Token**: De corta duración (15-60 minutos)
2. **Refresh Token**: De larga duración (días o semanas)

Cuando el access token expira, el cliente puede usar el refresh token para obtener un nuevo access token sin que el usuario tenga que iniciar sesión nuevamente.

> **IMPORTANTE: Consideraciones de seguridad para Refresh Tokens**
>
> Almacenar refresh tokens en el cliente (como localStorage) es vulnerable a ataques XSS. Para mitigar este riesgo, implementaremos una estrategia más segura usando cookies HTTP-only con la bandera Secure y SameSite=strict.

```typescript
// src/controllers/auth.controller.ts
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User, IUser } from "../models/user.model";
import { RefreshToken } from "../models/refreshToken.model";

const generateTokens = (user: IUser) => {
  const accessToken = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" }
  );

  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET as string,
    { expiresIn: "7d" }
  );

  return { accessToken, refreshToken };
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const { accessToken, refreshToken } = generateTokens(newUser);

    await RefreshToken.create({
      token: refreshToken,
      userId: newUser._id,
    });

    // Configurar la cookie para el refresh token
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,           // No accesible desde JavaScript
      secure: true,             // Solo HTTPS
      sameSite: 'strict',       // Protección contra CSRF
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días en milisegundos
      path: '/api/auth',        // Solo disponible para rutas de autenticación
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
      accessToken,
      // No enviamos refreshToken en la respuesta JSON
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error });
  }
};
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error });
  }
};


export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;


    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const { accessToken, refreshToken } = generateTokens(user);

    await RefreshToken.create({
      token: refreshToken,
      userId: user._id,
    });

    // Configurar la cookie para el refresh token
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,           // No accesible desde JavaScript
      secure: true,             // Solo HTTPS
      sameSite: 'strict',       // Protección contra CSRF
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días en milisegundos
      path: '/api/auth',        // Solo disponible para rutas de autenticación
    });

    res.json({
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      accessToken,
      // No enviamos refreshToken en la respuesta JSON
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error });
  }
};
  } catch (error) {
    res.status(500).json({ message: "Login failed", error });
  }
};


export const logout = async (req: Request, res: Response) => {
  try {
    // Obtener el refresh token de la cookie en lugar del body
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(400).json({ message: 'No refresh token provided' });
    }

    await RefreshToken.findOneAndDelete({ token: refreshToken });

    // Eliminar la cookie de refresh token
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/api/auth',
    });

    res.json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({ message: "Logout failed", error });
  }
};


export const refreshToken = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token required" });
    }


    const tokenDoc = await RefreshToken.findOne({ token: refreshToken });
    if (!tokenDoc) {
      // Si el token no existe en la BD, limpiar la cookie
      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/api/auth',
      });
      return res.status(401).json({ message: "Invalid refresh token" });
    }


    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET as string
    ) as { id: string };


    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }


    const accessToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: "15m" }
    );

    // Opcionalmente, implementar rotación de refresh tokens para mayor seguridad
    // Esto implica generar un nuevo refresh token, actualizar la BD y la cookie

    res.json({
      accessToken,
    });
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      // Limpiar la cookie si el token expiró
      res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        path: '/api/auth',
      });
      return res
        .status(401)
        .json({ message: "Refresh token expired, please login again" });
    }

    res.status(500).json({ message: "Token refresh failed", error });
  }
};
```

**Explicación del manejo de expiración:**

1. **Tokens de larga duración**: El access token tiene una vida útil larga (1d).

2. **Refresh Tokens en cookies HTTP-only**:

   - Los refresh tokens se almacenan en cookies HTTP-only en lugar de ser enviados en el cuerpo de la respuesta JSON.
   - Estas cookies no son accesibles mediante JavaScript, lo que protege contra ataques XSS.
   - Se configuran con `secure: true` para que solo se envíen a través de HTTPS.
   - Se configuran con `sameSite: 'strict'` para proteger contra ataques CSRF.

3. **Almacenamiento seguro en backend**:

   - Los refresh tokens también se almacenan en la base de datos para validación y para poder invalidarlos cuando sea necesario.
   - Esto permite revocar sesiones específicas (por ejemplo, durante el logout o si se detecta actividad sospechosa).

4. **Manejo seguro en endpoints**:

   - Los endpoints de logout y refresh obtienen el token de la cookie en lugar del cuerpo de la solicitud.
   - Al cerrar sesión, se elimina tanto el token de la base de datos como la cookie del cliente.

5. **Posibilidad de rotación de tokens**:
   - Cada vez que se usa un refresh token, se podría implementar una rotación (generar un nuevo refresh token).
   - Esta rotación aumenta la seguridad al cambiar constantemente los tokens.

Este enfoque proporciona un buen equilibrio entre seguridad y experiencia de usuario. El usuario no necesita iniciar sesión frecuentemente, pero los tokens de acceso tienen un tiempo de vida limitado y los refresh tokens se almacenan de manera segura.
