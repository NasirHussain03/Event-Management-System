const connectDB = require("./config/db");
const User = require("./models/User");
const Product = require("./models/Product");
const bcrypt = require("bcryptjs");

async function seed() {
  await connectDB();
  await User.deleteMany({});
  await Product.deleteMany({});

  const pass = await bcrypt.hash("password123", 10);

  const admin = new User({
    name: "Admin",
    email: "admin@example.com",
    password: pass,
    role: "admin",
  });
  const vendor = new User({
    name: "Vendor A",
    email: "vendor@example.com",
    password: pass,
    role: "vendor",
  });
  const user = new User({
    name: "Customer",
    email: "user@example.com",
    password: pass,
    role: "user",
  });

  await admin.save();
  await vendor.save();
  await user.save();

  const p1 = new Product({
    vendor: vendor._id,
    title: "Event Stall A",
    description: "Booth for tech event",
    price: 5000,
    quantity: 10,
  });
  const p2 = new Product({
    vendor: vendor._id,
    title: "Speaker Slot",
    description: "30 minute speaking slot",
    price: 15000,
    quantity: 5,
  });
  await p1.save();
  await p2.save();

  console.log("Seed done");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
