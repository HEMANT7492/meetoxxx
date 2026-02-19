module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("interest",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        interest:{
            type:DataTypes.TEXT
        },
    },{
        paranoid: true
    });
}