module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("verifiedAccount",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        isVerified:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
        verificationType:{
            type:DataTypes.STRING
        }
    },{
        paranoid: true
    });
}