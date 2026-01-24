import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import passport from "passport";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import { getUserByUsername, getUserById } from "../db/queries.js";

dotenv.config("../.env");

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try {
            console.log(username, password);
            const user = await getUserByUsername(username);

            if (!user) {
                return done(null, false, { message: "Incorrect username" });
            }
            console.log(user);  
            const match = await bcrypt.compare(password, user.password);
            if (!match) {
                return done(null, false, { message: "Incorrect password" });
            }
            return done(null, user);
        } catch (err) {
            return done(err);
        }
    })
);

let opts = {};
opts.jwtFromRequest = ExtractJwt.fromAuthHeaderAsBearerToken();
opts.secretOrKey = process.env.JWT_SECRET;

passport.use(new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
        let user = await getUserById(jwt_payload.id);
        if (!user) {
            done(null, false, "Invalid token");
        } else {
            done(null, user);
        }
    } catch (error) {
        done(error, false);
    }
}));

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await getUserById(id);
        done(null, user);
    } catch (err) {
        done(err);
    }
});

export default passport;