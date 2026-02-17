const mysql = require('mysql2');
const path=require('path');

pathJson={path : path.resolve(__dirname,'../.env')};
require('dotenv').config(pathJson);

const connection = mysql.createConnection({
    host: process.env.DB_HOST ,
    user: process.env.DB_USER ,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }   
    console.log('Connected to the MySQL database.');
});

connection.closeConnection = () => {
    connection.end((err) => {
        if (err) {  
            console.error('Error closing the database connection:', err);
            return;
        }
        console.log('Database connection closed.');
    });
};

module.exports = connection;


