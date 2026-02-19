const config = require("../config/config");
const { Sequelize, DataTypes } = require("sequelize");



const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
        host:config.host,
        dialect:config.dialect,
        operatorsAliases:false,
        // logging:false,
        // dialectOptions:{
        //     useUTC:false
        // },
        timezone:"+05:30",
        pool:{
            max: config.pool.max,
            min: config.pool.min,
            acquire: config.pool.acquire,
            idle: config.pool.idle,
        }
    }
);


sequelize.authenticate()
.then(()=>{
    console.log("Connection Successful.");
})
.catch((e)=>{
    console.log("Connection failed.",e);
})

  
const db = {};


db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = require("./user")(sequelize,DataTypes);
db.Image = require("./imagesAndVideos")(sequelize,DataTypes);
db.Location = require("./location")(sequelize,DataTypes);
db.Vip = require("./vip")(sequelize,DataTypes);
db.Interest = require("./interest")(sequelize,DataTypes);
db.Authorization = require("./authorization")(sequelize,DataTypes);
db.UserFcmToken = require("./userFCMToken")(sequelize,DataTypes);
db.UserFcmTopic = require("./userFcmTopic")(sequelize,DataTypes);
db.VerifiedAccount = require("./verifiedAccount")(sequelize,DataTypes);
db.ShowUserType = require("./showUserType")(sequelize,DataTypes);
db.SexualOrientation = require("./sexualOrientation")(sequelize,DataTypes);
db.AllMatches = require("./allMatches")(sequelize,DataTypes);
db.Chat = require("./chats")(sequelize,DataTypes);
db.Status = require("./userStatus")(sequelize,DataTypes);
db.BlockedUser = require("./blockedUser")(sequelize,DataTypes);


db.User.hasOne(db.Vip);
db.Vip.belongsTo(db.User);

db.User.hasMany(db.Image);
db.Image.belongsTo(db.User);

db.User.hasOne(db.Location);
db.Location.belongsTo(db.User);

db.User.hasMany(db.Interest);
db.Interest.belongsTo(db.User);

db.User.hasOne(db.Authorization);
db.Authorization.belongsTo(db.User);

db.User.hasOne(db.UserFcmToken);
db.UserFcmToken.belongsTo(db.User);

db.User.hasMany(db.UserFcmTopic);
db.UserFcmTopic.belongsTo(db.User);

db.User.hasOne(db.VerifiedAccount);
db.VerifiedAccount.belongsTo(db.User);


db.User.hasOne(db.ShowUserType);
db.ShowUserType.belongsTo(db.User);


db.User.hasMany(db.SexualOrientation);
db.SexualOrientation.belongsTo(db.User);

db.User.hasMany(db.AllMatches);
db.AllMatches.belongsTo(db.User);

db.User.hasMany(db.BlockedUser);
db.BlockedUser.belongsTo(db.User);



db.sequelize.sync({ force: false })
//db.sequelize.sync({ alter: true })
.then(()=>{
    console.log("Database re-sync done.");
})

module.exports = db;
