require("dotenv").config();
const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const router = express.Router();

const tokenverify = require("./verifyToken");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

app.use(express.json());

router.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username && !email && !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await prisma.user.findUnique({
            where: {
                email
            }
        });
        if (existingUser) {
            return res.status(409).json({ message: "User already exists" });
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await prisma.user.create({
                data: {
                    username,
                    email,
                    password: hashedPassword
                }
            });
            const token = await jwt.sign({ userId: user.id }, process.env.TOKEN, { expiresIn: "1h" });
            return res.status(201).json({
                message: "Signup successful",
                userInfo: { userId: user.id, username, email },
                token: token
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await prisma.user.findUnique({
            where: { email }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password" });
        }

        // Generate token
        const token = jwt.sign({ userId: user.id }, process.env.TOKEN, { expiresIn: "1h" });

        // Return response with token
        return res.status(200).json({
            message: "Login successful",
            userInfo: {
                username: user.username,
                email: user.email
            },
            token: token // This should be the JWT token string
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/uploadNote", tokenverify, async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title && !content) {
            return res.status(404).json({ message: "no title and content avaliable" });
        }

        const data = await prisma.note.create({
            data: {
                title,
                content,
                userId: req.userId
            }
        })
        if (!data) {
            return res.status(400).json({ message: "failed to upload notes" });
        } else {
            return res.status(200).json({ message: "success" })
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
})

router.delete("/deleteNotes", tokenverify, async (req, res) => {
    try {
        const { noteID } = req.body;
        console.log("noteid", noteID);

        if (!noteID) {
            return res.status(400).json({ message: "Note ID is required" });
        }

        const findunique = await prisma.note.findUnique({
            where: {
                id: noteID
            }
        });

        if (!findunique) {
            return res.status(404).json({ message: "No note found with this ID" });
        }

        const deleteNote = await prisma.note.delete({
            where: {
                id: noteID
            }
        });

        return res.status(200).json({ message: "Note deleted successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

router.get("/fetchNotes", tokenverify, async (req, res) => {
    try {
        const fetch = await prisma.note.findMany();
        res.status(200).json({ message: "success", notes: fetch })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server issue" });
    }
})

module.exports = router;