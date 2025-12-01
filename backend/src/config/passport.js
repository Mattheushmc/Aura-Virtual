const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/api/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({ email: profile.emails[0].value });

        if (user) {
            return done(null, user);
        }

        user = new User({
            name: profile.displayName,
            email: profile.emails[0].value,
            password: 'google-oauth-user',
            role: 'participante'
        });

        await user.save();
        return done(null, user);
    } catch (error) {
        return done(error, null);
    }
}));

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

const GitHubStrategy = require('passport-github2').Strategy;

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/api/auth/github/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const email = profile.emails[0]?.value || `${profile.username}@github.com`;

        let user = await User.findOne({ email });

        if (user) {
            return done(null, user);
        }

        user = new User({
            name: profile.displayName || profile.username,
            email: email,
            password: 'github-oauth-user',
            role: 'participante'
        });

        await user.save();
        return done(null, user);
    } catch (error) {
        return done(error, null);
    }
}));
module.exports = passport;