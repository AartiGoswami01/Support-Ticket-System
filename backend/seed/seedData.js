const User = require("../models/User");
const bcrypt = require("bcryptjs");

const seedData = async () => {
  try {
    const adminExists = await User.findOne({
      email: "admin@support.com",
    });

    if (!adminExists) {
      await User.create({
        name: "Admin User",
        email: "admin@support.com",
        passwordHash: await bcrypt.hash("admin123", 10),
        role: "admin",
      });

      console.log("Admin user created");
    }

    const aliceExists = await User.findOne({
      email: "alice@example.com",
    });

    if (!aliceExists) {
      await User.create({
        name: "Alice Johnson",
        email: "alice@example.com",
        passwordHash: await bcrypt.hash("password123", 10),
        role: "customer",
      });
    }

    const bobExists = await User.findOne({
      email: "bob@example.com",
    });

    if (!bobExists) {
      await User.create({
        name: "Bob Smith",
        email: "bob@example.com",
        passwordHash: await bcrypt.hash("password123", 10),
        role: "customer",
      });
    }

    console.log("Seed data checked");
  } catch (err) {
    console.log(err);
  }
};

module.exports = seedData;