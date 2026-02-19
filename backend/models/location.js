module.exports = (sequelize,DataTypes)=>{
    const error = "Location required...";
    return sequelize.define("location",{
        userId:{
            type:DataTypes.INTEGER,
            allowNull: false,
            unique: {
                msg:"Location already added..."
            }
        },
        lat:{
            type:DataTypes.DOUBLE,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: error
                },
                notNull:{
                    msg: error
                }
            }
        },
        lng:{
            type:DataTypes.DOUBLE,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: error
                },
                notNull:{
                    msg: error
                }
            }
        },
        address:{
            type:DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: error
                },
                notNull:{
                    msg: error
                }
            }
        },
    },{
        paranoid: true
    });
}