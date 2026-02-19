module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("userFcmTopic",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        fcmTopic:{
            type:DataTypes.TEXT
        },
        

    },{
        paranoid: true
    });
}