const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.cluster08.1hfthtm.mongodb.net",
  (err, records) => {
    console.log("ERR =", err);
    console.log("RECORDS =", records);
  }
);