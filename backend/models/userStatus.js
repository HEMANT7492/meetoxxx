module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("status",{
        uId:{
            type:DataTypes.INTEGER
        },
        status:{
            type:DataTypes.BOOLEAN
        },
    });
}