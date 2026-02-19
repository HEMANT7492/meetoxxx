// module.exports = {
//     database:process.env.DATA_BASE,
//     username:process.env.USER_NAME,
//     password:process.env.PASSWORD,
//     host:process.env.HOST,
//     dialect:process.env.DIALECT,
//     pool:{
//         max: 5,
//         min: 0,
//         acquire: 30000,
//         idle: 10000
//     }
// }

// module.exports = {
//     domain : 'http://192.168.1.21:3001/',
//     database: process.env.DATA_BASE,
//     username:process.env.USER_NAME,
//     password:process.env.PASSWORD,
//     host:process.env.HOST,
//     dialect:process.env.DIALECT,
//     pool:{
//         max: 97,
//         min: 1,
//         acquire: 30000,
//         idle: 10000
//     }
// }


require("dotenv").config();

module.exports = {
  domain: process.env.DOMAIN || "http://localhost:3001",

  database: process.env.DATA_BASE || "meetoxx",
  username: process.env.USER_NAME || "root",
  password: process.env.PASSWORD || "",
  host: process.env.HOST || "127.0.0.1",

  // 🔥 IMPORTANT: fallback added
  dialect: process.env.DIALECT || "mysql",

  pool: {
    max: 97,
    min: 1,
    acquire: 30000,
    idle: 10000
  }
};
