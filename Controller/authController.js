import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import prisma from "../prisma.js";

// register function

export const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { username, password: hashed },

      select: { id: true, username: true, createdAt: true },
    });

    res.status(201).json({ message: "User registered", user });
  } catch (err) {
    res.status(400).send(err.message);
  }
};