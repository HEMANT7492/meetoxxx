module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("allMatches",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        matcherId:{
            type:DataTypes.INTEGER,
            defaultValue:0
        },
        like:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
        visit:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
        superLike:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
        isMatched:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
    });
}