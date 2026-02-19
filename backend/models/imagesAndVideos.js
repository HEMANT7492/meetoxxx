module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("imageAndVideo",{
        userId:{
            type:DataTypes.INTEGER
        },
        image:{
            type:DataTypes.STRING
        },
        video:{
            type:DataTypes.STRING
        }, 
        isImage:{
            type:DataTypes.BOOLEAN,
            defaultValue: false
        },
    },{
        paranoid: true
    });
}

