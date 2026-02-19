module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("blockedUser",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        blockedByUserId:{
            type:DataTypes.INTEGER,
            defaultValue:0
        },
        type:{
            type:DataTypes.STRING
        }
    });
}