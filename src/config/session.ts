import session from 'express-session';
import MongoStore from 'connect-mongo';

const sessionConfig = session({
    secret: process.env.SESSION_SECRET || 'chave-secreta-do-projecto',
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: 'mongodb://127.0.0.1:27017/portal_academico'
    }),

    cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }
});

export default sessionConfig