# Lab 1 - Connecting a Database (Lab 13.1 - Connecting a Database)

# Author

Dewan Farhad Mahmud (Rocky)
Software Engineering Trainee - Per Scholas

# Description

This project demonstrates how to connect a Node.js and Express application to a MongoDB Atlas cloud database. The application uses environment variables to securely store database credentials and verifies the connection using a MongoDB ping command.
This lab establishes the foundational backend setup required for future application development.

# Technologies Used

• Node.js
• Express.js
• MongoDB Atlas
• MongoDB Node.js Driver (mongodb)
• dotenv

# Project Setup

1. Create a MongoDB Atlas project and M0 cluster/free
2. Create a database user with read and write permissions
3. Configure network access to allow connections from 0.0.0.0/0 (for lab purposes)
4. Initialize a Node.js project
5. Install required dependencies (express, mongodb, dotenv)
6. Store the MongoDB connection string in a .env file
7. Connect the Express server to MongoDB using MongoClient

# Environment Variables

This project uses environment variables to protect sensitive information.
The .env file is not committed to version control.

# .env file:

MONGO_URI="Not included for security purposes"
PORT=3001

# How to Run the Project

1. Install dependencies
   - npm install express mongodb dotenv
2. Start the server
   - node server.js
3. Open a browser and visit
   - http://localhost:3001
   If the database connection is successful, the server will return:
   { "message": "Successfully connected to the database!" }

# Security Notes

The .env file is excluded from the GitHub repository using .gitignore to prevent exposing database credentials.

# Reflection Questions

1. Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)?
   Whitelisting IP addresses ensures that only trusted sources can access the database. Allowing connections from anywhere increases the risk of unauthorized access, brute-force attacks, and potential data breaches. In production environments, restricting IP access is an important security measure.
2. What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment?
   The dotenv package allows sensitive information such as database credentials to be stored outside of the source code in environment variables. This prevents credentials from being exposed in public repositories. In production environments, environment variables can be managed through cloud hosting platforms, container configuration, or secret management services.
3. If your application failed to connect, what are the first few steps you would take to debug the issue?
   I would verify that the MongoDB connection string, username, and password are correct. I would confirm that my IP address is allowed in MongoDB Atlas network access and that the cluster is running. I would also check that the .env file is loading correctly and restart the server. Finally, I would review the error messages in the console to identify the issue.