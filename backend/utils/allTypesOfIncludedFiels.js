module.exports = (db)=>{
    return [
        {
            model:db.Image,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.Interest,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.Location,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.SexualOrientation,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.ShowUserType,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.VerifiedAccount,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.Vip,
            attributes: { exclude: ['deletedAt'] }
        },
        {
            model:db.UserFcmToken,
            attributes: { exclude: ['deletedAt'] }
        }, 
        {
            model:db.BlockedUser
        },  
        {
            model:db.AllMatches
        }
    ]
}
