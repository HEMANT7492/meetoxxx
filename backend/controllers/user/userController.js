const { Op } = require("sequelize");
const db = require("../../models");
const response = require("../../models/response");
const allTypesOfIncludedFields = require("../../utils/allTypesOfIncludedFiels");
const { getDateOfByAge } = require("../../utils/calculateAge");

/**
 * creating new user in data base
 */

const createUser = async (req, res) => {
  const t = await db.sequelize.transaction();
  try {
    const newUser = await db.User.create(req.body, {
      include: [
        db.Vip,
        db.ShowUserType,
        db.SexualOrientation,
        db.Image,
        db.Authorization,
        db.Location,
      ],
      transaction: t,
    });
    await t.commit();
    response.status = 1;
    response.message = "Successfully registered...";
    response.data = newUser.id;
    res.status(200).json(response);
  } catch (e) {
    await t.rollback();
    response.status = 0;
    response.data = null;
    e.errors.forEach((error) => {
      response.message = error.message;
    });
    res.status(400).json(response);
  }
};

/**
 * updating user by id in data base
 */

const updateUser = async (req, res) => {
  try {
    const updatedUser = await db.User.update(req.body, {
      where: {
        id: req.body.id,
      },
    });
    response.status = updatedUser[0] ? 1 : 0;
    response.message = updatedUser[0] ? "Successfully updated..." : "Failed...";
    response.data = null;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.data = null;
    e.errors.forEach((error) => {
      response.message = error.message;
    });
    res.status(400).json(response);
  }
};

/**
 * soft deleting user by id from data base
 */

const softDeleteUser = async (req, res) => {
  try {
    const d = await db.User.destroy({
      where: {
        id: req.params.id,
      },
    });
    response.status = 1;
    response.message = "Successfully deleted...";
    response.data = d;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

const fullDeleteUser = async (req, res) => {
  try {
    const d = await db.User.destroy({
      where: {
        id: req.params.id,
      },
      force: true,
    });
    response.status = 1;
    response.message = "Successfully fully deleted...";
    response.data = d;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding user by id from data base
 */

const findUserById = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.params.id, {
      attributes: { exclude: ["deletedAt"] },
      include: allTypesOfIncludedFields(db),
    });
    response.status = user ? 1 : 0;
    response.message = user ? "User found..." : "User not found...";
    response.data = user;
    res.status(user ? 200 : 404).json(response);
  } catch (e) {
    console.log(e);
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * get user settings (dob, gender, visibility flags, show type, sexual orientations)
 */
const getUserSettings = async (req, res) => {
  try {
    const user = await db.User.findByPk(req.params.id, {
      attributes: [
        "id",
        "dob",
        "gender",
        "showGender",
        "showSexualOrientation",
      ],
      include: [
        {
          model: db.SexualOrientation,
          attributes: ["orientation"],
        },
        {
          model: db.ShowUserType,
          attributes: ["type"],
        },
      ],
    });
    if (!user) {
      response.status = 0;
      response.message = "User not found...";
      response.data = null;
      return res.status(404).json(response);
    }

    // Normalize to plain object and ensure keys match frontend expectations
    const u = user.get ? user.get({ plain: true }) : user;

    const normalized = {
      id: u.id,
      dob: u.dob || null,
      gender: u.gender || null,
      showGender: !!u.showGender,
      showSexualOrientation: !!u.showSexualOrientation,
      sexualOrientations: u.SexualOrientations || u.sexualOrientations || [],
      showUserType: u.ShowUserType || u.showUserType || null,
    };

    response.status = 1;
    response.message = "Settings fetched...";
    response.data = normalized;
    res.status(200).json(response);
  } catch (e) {
    console.log(e);
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * update user settings (dob, gender, visibility flags, show type, sexual orientations)
 */
const updateUserSettings = async (req, res) => {
  const t = await db.sequelize.transaction();
  try {
    const {
      id,
      dob,
      gender,
      showGender,
      showSexualOrientation,
      showType,
      sexualOrientations,
    } = req.body;

    // update core user fields if provided
    await db.User.update(
      { dob, gender, showGender, showSexualOrientation },
      {
        where: { id },
        transaction: t,
      },
    );

    // update show type if provided
    if (typeof showType !== "undefined") {
      await db.ShowUserType.update(
        { type: showType },
        {
          where: { userId: id },
          transaction: t,
        },
      );
    }

    // update sexual orientations if provided (array of { userId, orientation })
    if (Array.isArray(sexualOrientations)) {
      await db.SexualOrientation.destroy({
        where: { userId: id },
        force: true,
        transaction: t,
      });
      if (sexualOrientations.length > 0) {
        // ensure each item has userId
        const bulk = sexualOrientations.map((s) => ({
          userId: id,
          orientation: s.orientation || s,
        }));
        await db.SexualOrientation.bulkCreate(bulk, { transaction: t });
      }
    }

    await t.commit();
    response.status = 1;
    response.message = "Settings updated...";
    response.data = null;
    res.status(200).json(response);
  } catch (e) {
    await t.rollback();
    console.log(e);
    response.status = 0;
    response.data = null;
    response.message = "Something went wrong...";
    res.status(500).json(response);
  }
};

/**
 * finding user by email from data base
 */

const findUserByEmail = async (req, res) => {
  try {
    const user = await db.User.findOne({
      where: {
        email: req.params.email,
      },
      attributes: { exclude: ["deletedAt"] },
      include: allTypesOfIncludedFields(db),
    });
    response.status = user ? 1 : 0;
    response.message = user ? "User found..." : "User not found...";
    response.data = user;
    res.status(user ? 200 : 404).json(response);
  } catch (e) {
    console.log("Error in findUserByEmail:", e.message);
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding all user in 10 limit
 */

const findUsers = async (req, res) => {
  try {
    const page = req.params.page;
    const user = await db.User.findAll({
      attributes: { exclude: ["deletedAt"] },
      offset: (page - 1) * 20,
      limit: 20,
    });
    response.status = user ? 1 : 0;
    response.message = user ? "User found..." : "User not found...";
    response.data = user;
    res.status(user ? 200 : 404).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding random user from data base
 * with tables join (Image,Location,FcmToken,allMatch) limit max = 10
 */

const findRandomUsers = async (req, res) => {
  // const ids = [];
  //  res.status(200).json({me :"ID", });
  try {
    const showtype = await db.ShowUserType.findOne({
      where: {
        userId: req.params.id,
      },
    });

    if (showtype) {
      const user = await db.User.findAll({
        where: {
          isActive: true,
          id: {
            [Op.and]: {
              [Op.ne]: req.params.id,
              [Op.notIn]: db.Sequelize.literal(
                "(SELECT `matcherId` FROM `allMatches` WHERE `userId`= '" +
                  req.params.id +
                  "' AND `like`='1' GROUP BY `matcherId`)",
              ),
            },
          },
          gender: showtype.type,
        },
        order: db.Sequelize.literal("rand()"),
        limit: 10,
        attributes: { exclude: ["deletedAt"] },
        include: [
          {
            model: db.Image,
            attributes: { exclude: ["deletedAt"] },
          },
          {
            model: db.Location,
            attributes: { exclude: ["deletedAt"] },
          },
          {
            model: db.UserFcmToken,
            attributes: { exclude: ["deletedAt"] },
          },
          {
            model: db.AllMatches,
          },
        ],
      });
      if (user.length == 0) {
        ((response.status = 0), (response.message = "People not found..."));
        response.data = null;
        return res.status(404).json(response);
      }
      ((response.status = 1), (response.message = "People found..."));
      response.data = user;
      res.status(200).json(response);
    } else {
      ((response.status = 0), (response.message = "Users not found..."));
      response.data = null;
      return res.status(404).json(response);
    }
  } catch (e) {
    console.log(e);
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

const getFilteredUser = async (
  id,
  filteredGender,
  min,
  max,
  type = Op.in,
  page,
) => {
  const minAge = getDateOfByAge(min);
  const maxAge = getDateOfByAge(max);
  console.log(id, page);
  return await db.User.findAll({
    where: {
      isActive: true,
      id: {
        [type]: id,
      },
      gender: {
        [Op.in]: filteredGender,
      },
      dob: {
        [Op.between]: [maxAge, minAge],
      },
    },
    order: db.Sequelize.literal("rand()"),
    offset: (page - 1) * 20,
    limit: 20,
    attributes: { exclude: ["deletedAt"] },
    include: [
      {
        model: db.Image,
        attributes: { exclude: ["deletedAt"] },
      },
      {
        model: db.Location,
        attributes: { exclude: ["deletedAt"] },
      },
    ],
  });
};

/**
 * finding random user from data base
 * with tables join (Image,Location,FcmToken,allMatch) limit max = 10
 */

const findRandomUsersOnly = async (req, res) => {
  const genderType = ["Male", "Female", "Transgender"];
  try {
    const id = req.params.id;
    const distance = req.query.distance;
    const lat = req.query.lat;
    const lng = req.query.lng;
    const gender = req.query.gender;
    const page = req.query.page ? parseInt(req.query.page) : 1;
    // console.log(id, page);
    const ageMin = req.query.ageMin ? req.query.ageMin : 18;
    const ageMax = req.query.ageMax ? req.query.ageMax : 90;

    if (lat && lng && parseInt(distance) < 3) {
      response.status = 0;
      response.message = "Minimum 3 km distance allowed...";
      response.data = null;
      return res.status(400).json(response);
    }

    const filteredGender = genderType.includes(gender) ? [gender] : genderType;

    if (lat && lng) {
      const users = await getFilteredUser(
        db.Sequelize.literal(
          "(SELECT `userId` from `locations` WHERE `userId`!='" +
            id +
            "' AND ( 6371 * acos(cos(radians(" +
            lat +
            ")) * cos(radians(lat)) * cos(radians(lng) - radians(" +
            lng +
            ")) + sin(radians(" +
            lat +
            ")) * sin(radians(lat ))) ) <= " +
            distance +
            " GROUP by `id`)",
        ),
        filteredGender,
        ageMin,
        ageMax,
        Op.in,
        page,
      );

      if (users.length == 0) {
        response.status = 0;
        response.message = "People not found...";
        response.data = null;
        return res.status(404).json(response);
      }
      response.status = 1;
      response.message = "People found...";
      response.data = users;
      res.status(200).json(response);
    } else {
      const user = await getFilteredUser(
        id,
        filteredGender,
        ageMin,
        ageMax,
        Op.ne,
        page,
      );

      if (user.length == 0) {
        response.status = 0;
        response.message = "People not found...";
        response.data = null;
        return res.status(404).json(response);
      }
      response.status = 1;
      response.message = "People found...";
      response.data = user;
      res.status(200).json(response);
    }
  } catch (e) {
    console.log(e);
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding users from data base
 * which are in connection limit max = 10
 */

const findAllMatchedUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page);

    const users = await db.User.findAll({
      offset: (page - 1) * 20,
      limit: 20,
      attributes: { exclude: ["deletedAt"] },
      include: [
        {
          model: db.Image,
          attributes: { exclude: ["deletedAt"] },
        },
        {
          model: db.AllMatches,
          where: {
            matcherId: req.params.id,
            isMatched: true,
          },
        },
      ],
    });

    if (users.length == 0) {
      response.status = 0;
      response.message = "People not found...";
      response.data = null;
      return res.status(404).json(response);
    }
    response.status = 1;
    response.message = "People found...";
    response.data = users;
    res.status(200).json(response);
  } catch (e) {
    console.log(e);
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding users from data base
 * which are in visited limit max = 10
 */

const findAllVisitedUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page);
    const users = await db.User.findAll({
      offset: (page - 1) * 20,
      limit: 20,
      attributes: { exclude: ["deletedAt"] },
      include: [
        {
          model: db.Image,
          attributes: { exclude: ["deletedAt"] },
        },
        {
          model: db.AllMatches,
          where: {
            matcherId: req.params.id,
            visit: true,
          },
        },
      ],
    });

    if (users.length == 0) {
      response.status = 0;
      response.message = "People not found...";
      response.data = null;
      return res.status(404).json(response);
    }
    response.status = 1;
    response.message = "People found...";
    response.data = users;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding users from data base
 * which are liked limit max = 10
 */

const findAllLikedUser = async (req, res) => {
  try {
    const page = parseInt(req.query.page);
    const users = await db.User.findAll({
      offset: (page - 1) * 20,
      limit: 20,
      attributes: { exclude: ["deletedAt"] },
      include: [
        {
          model: db.Image,
          attributes: { exclude: ["deletedAt"] },
        },
        {
          model: db.AllMatches,
          where: {
            matcherId: req.params.id,
            like: true,
          },
        },
      ],
    });

    if (users.length == 0) {
      response.status = 0;
      response.message = "People not found...";
      response.data = null;
      return res.status(404).json(response);
    }
    response.status = 1;
    response.message = "People found...";
    response.data = users;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding users from data base
 * which are superliked limit max = 10
 */

const findAllSuperLikedUser = async (req, res) => {
  try {
    const page = parseInt(req.query.page);
    const users = await db.User.findAll({
      offset: (page - 1) * 20,
      limit: 20,
      attributes: { exclude: ["deletedAt"] },
      include: [
        {
          model: db.Image,
          attributes: { exclude: ["deletedAt"] },
        },
        {
          model: db.AllMatches,
          where: {
            matcherId: req.params.id,
            superLike: true,
          },
        },
      ],
    });

    if (users.length == 0) {
      response.status = 0;
      response.message = "People not found...";
      response.data = null;
      return res.status(404).json(response);
    }
    response.status = 1;
    response.message = "People found...";
    response.data = users;
    res.status(200).json(response);
  } catch (e) {
    response.status = 0;
    response.message = "Something went wrong...";
    response.data = null;
    res.status(500).json(response);
  }
};

/**
 * finding users from data base
 * which are superliked limit max = 10
 */


// const { Op } = require("sequelize");

const findSearchUsers = async (req, res) => {
  try {

    const id = parseInt(req.query.id);
    const keyword = req.query.keyword || "";
    const page = parseInt(req.query.page) || 1;

    // ⭐ MySQL SAFE LIKE
    const nameFilter = keyword
      ? { [Op.like]: `%${keyword}%` }
      : { [Op.ne]: null };

    const users = await db.User.findAll({

      offset: (page - 1) * 20,
      limit: 20,

      attributes: { exclude: ["deletedAt"] },

      where: {
        id: { [Op.ne]: id },
        name: nameFilter
      },

      include: [
        {
          model: db.Interest,
          attributes: { exclude: ["deletedAt"] }
        },
        {
          model: db.Image,
          required: false,
          attributes: { exclude: ["deletedAt"] }
        }
      ]

    });

    return res.status(200).json({
      status: users.length ? 1 : 0,
      message: users.length
        ? "People found"
        : "People not found",
      data: users
    });

  } catch (e) {
    console.log(e);

    res.status(500).json({
      status: 0,
      message: "Server error",
      data: []
    });
  }
};


// const findSearchUsers = async (req, res) => {
//   try {

//     const id = req.query.id;
//     const keyword = req.query.keyword || "";
//     const page = parseInt(req.query.page) || 1;

//     const users = await db.User.findAll({

//       offset: (page - 1) * 20,
//       limit: 20,

//       attributes: { exclude: ["deletedAt"] },

//       where: {
//         id: { [Op.ne]: id },

//         // ⭐ Case insensitive name search
//         name: {
//           [Op.iLike]: `%${keyword}%`  // PostgreSQL
//           // MySQL use this instead:
//           // [Op.like]: `%${keyword}%`
//         }
//       },

//       include: [
//         {
//           model: db.Interest,
//           attributes: { exclude: ["deletedAt"] }
//         },

//         {
//           model: db.Image,
//           attributes: { exclude: ["deletedAt"] },
//           required: false,

//           // ⭐ FIXED IMAGE FILTER
//           where: {
//             [Op.and]: [
//               { Image: { [Op.ne]: "" } },
//               { Image: { [Op.not]: null } }
//             ]
//           }
//         }
//       ]

//     });

//     if (!users.length) {
//       return res.status(200).json({
//         status: 0,
//         message: "People not found",
//         data: []
//       });
//     }

//     res.status(200).json({
//       status: 1,
//       message: "People found",
//       data: users
//     });

//   } catch (e) {
//     console.log(e);

//     res.status(500).json({
//       status: 0,
//       message: "Something went wrong",
//       data: null
//     });
//   }
// };

module.exports = {
  createUser,
  updateUser,
  softDeleteUser,
  fullDeleteUser,
  findUserByEmail,
  findUserById,
  findRandomUsers,
  findRandomUsersOnly,
  findAllMatchedUsers,
  findAllVisitedUsers,
  findAllLikedUser,
  findAllSuperLikedUser,
  findSearchUsers,
  findUsers,
  getUserSettings,
  updateUserSettings,
};
