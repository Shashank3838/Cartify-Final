const { MongoClient } = require("mongodb");

const uri =
"mongodb+srv://Praveen_db_user:Praveen20262027@cluster08.1hfthtm.mongodb.net/?appName=Cluster08";

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();

    console.log("✅ CONNECTED");

    await client.db("admin").command({ ping: 1 });

    console.log("✅ PING SUCCESS");
  } catch (err) {
    console.error("❌ ERROR:", err);
  } finally {
    await client.close();
  }
}

run();