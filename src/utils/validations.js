var isUpdateAllowed = async (reqUpdates) => {
      const allowedUpdates = [
        "firstName",
        "lastName",
        "age",
        "gender"
      ];
      const updatesData = Object.keys(reqUpdates);
      return updatesData.every((update) => allowedUpdates.includes(update));
};

module.exports = {isUpdateAllowed};