module.exports = (sequelize,DataTypes)=>{
    return sequelize.define("chats",{
        senderId:{
            type:DataTypes.INTEGER
        },
        receiverId:{
            type:DataTypes.INTEGER
        },
        msg:{
            type:DataTypes.STRING
        },
    },{
        paranoid: true
    });
}