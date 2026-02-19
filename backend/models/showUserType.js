module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("showUserType",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        type:{
            type:DataTypes.STRING,
            validate: {
                notEmpty:{
                    msg:"Select atleast one match type..."
                } 
            }
        },
    },{
        paranoid: true
    });
}