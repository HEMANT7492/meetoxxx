module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("vip",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        isVip:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
        packagePrice:{
            type:DataTypes.INTEGER
        },
        vipPackageType:{
            type:DataTypes.STRING
        },
        startingDate:{
            type:DataTypes.BIGINT
        },
        endingDate:{
            type:DataTypes.BIGINT
        },
    },{
        paranoid: true
    });
}