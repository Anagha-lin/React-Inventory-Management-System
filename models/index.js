const mongoose = require("mongoose");

const uri = process.env.MONGO_URI;

async function main() {
	  try {
		      await mongoose.connect(uri, {
			            serverSelectionTimeoutMS: 5000,
			            family: 4, // forces IPv4 (fixes Windows DNS issues)
			          });
		      console.log("✅ MongoDB connected successfully");
		    } catch (error) {
			        console.error("❌ MongoDB connection failed:", error.message);
			      }
}

module.exports = { main };

