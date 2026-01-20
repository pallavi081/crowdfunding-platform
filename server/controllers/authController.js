import User from "../models/User.js";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check if user exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "User already exists" });

        // Create new user
        user = new User({ name, email, password });
        await user.save();

        res.status(201).json({ msg: "User registered safely", user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "User not found" });

        // In a real app, use bcrypt.compare here
        if (user.password !== password) return res.status(400).json({ msg: "Invalid credentials" });

        res.json({ msg: "Login success", user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
