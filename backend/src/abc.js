const db = require("../models")


const send = async () => {
    try {
        const user = await db.User.findOne({
            where: {
                id: 10//userId
            }
        })
        const message = {
            data: {
                title: `You are matched with ${user.name}`,
                body: `${user.name} is just swiped you right, you got your match congratulations. You can now chat with ${user.name}.`
            }
        };
    
        sendMessageToTopic("Meetoxx", message)
    } catch (error) {
        console.log(error);
    }

}