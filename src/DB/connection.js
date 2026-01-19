import { Sequelize } from "sequelize";

export const connection = new Sequelize("quiz", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

export const checkConnection = async () => {
  try {
    await connection.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export const checkSync = async () => {
  try {
    await connection.sync();
    console.log("sync has been established successfully.");
  } catch (error) {
    console.error("Unable to sync to the database:", error);
  }
};
