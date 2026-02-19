module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("authorization",{
        userId:{
            type:DataTypes.INTEGER
        },
        isLogin:{
            type:DataTypes.BOOLEAN,
            defaultValue: true
        },
    },{
        paranoid: true
    });
}