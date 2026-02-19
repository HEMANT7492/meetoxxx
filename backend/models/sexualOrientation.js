module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("sexualOrientation",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false
        },
        orientation:{
            type:DataTypes.STRING,
            validate: {
                notEmpty:{
                    msg:"Select sexual Orientation..."
                } 
            }
        },
    },{
        paranoid: true
    });
}