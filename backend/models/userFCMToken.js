module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("userFcmToken",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        fcmToken:{
            type:DataTypes.TEXT
        },
    },{
        paranoid: true
    });
}