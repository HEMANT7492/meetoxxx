const db = require("../../models");
const response = require("../../models/response");

const updateUserInterest = async (req, res) => {
  try {
    await db.Interest.destroy({
      where: {
        userId: req.params.id,
      },
      force: true,
    });
    const interests = await db.Interest.bulkCreate(req.body);
    response.status = interests ? 1 : 0;
    response.message = interests ? "Successfully updated..." : "Failed";
    response.data = null;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

module.exports = {
  updateUserInterest,
};
