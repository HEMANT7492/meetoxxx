module.exports = (sequelize, DataTypes) => {
    return sequelize.define("user", {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Name cant be empty..."
                }
            }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: {
                msg: "Email already taken..."
            },
            validate: {
                isEmail: {
                    msg: "Must ba a valid email..."
                },
                notEmpty: {
                    msg: "Email cant be empty..."
                }
            }
        },
        gender: {
            type: DataTypes.STRING,
            validate: {
                notEmpty: {
                    msg: "Gender cant be empty..."
                }
            }
        },
        level: {
            type: DataTypes.INTEGER,
            defaultValue: 1
        },
        dob: {
            type: DataTypes.DATEONLY,
            validate: {
                notEmpty: {
                    msg: "Date of birth cant be empty..."
                }
            },
            get() {
               
                let dateOfBirth = '';
                const rawValue = this.getDataValue('dob');
                if (rawValue) {
                    let date = new Date(rawValue);
                    const day = date.toLocaleString('default', { day: '2-digit' });
                    const month = date.toLocaleString('default', { month: 'short' });
                    const year = date.toLocaleString('default', { year: 'numeric' });
                    dateOfBirth =  day + ' ' + month + ', ' + year;
                }
                return dateOfBirth
            }
        },
        description: {
            type: DataTypes.TEXT
        },
        profileImage: {
            type: DataTypes.STRING,
            allowNull: true,
            comment: "Profile picture URL from social login or user upload"
        },
        height: {
            type: DataTypes.DOUBLE
        },
        weight: {
            type: DataTypes.DOUBLE
        },
        relation: {
            type: DataTypes.STRING
        },
        lookingFor: {
            type: DataTypes.TEXT
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        showGender: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        showSexualOrientation: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        }
    }, {
        paranoid: true
    });
}