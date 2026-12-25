# Azure Computer Store

A serverless computer store web application built with Microsoft Azure.

## 1. Project Overview

Azure Computer Store is a web application that allows users to browse and explore computer products.

The application uses Azure services to host the frontend, process backend requests, and store product information in a cloud database.

The project uses a serverless architecture, so there is no need to manage application servers.

## 2. Architecture

The application consists of three main Azure services:

- **Azure Static Web Apps:** Hosts the frontend application.
- **Azure Functions:** Handles backend API requests and application logic.
- **Azure Cosmos DB:** Stores and retrieves computer product information.

### Architecture Diagram

The following diagram shows the application components and how they communicate.

![Azure Computer Store Architecture](architecture/architecture.png)

## 3. Application Request Flow

The application follows this request and response flow:

1. A user opens the Computer Store application.
2. Azure Static Web Apps delivers the frontend.
3. The frontend sends an API request to Azure Functions.
4. Azure Functions processes the request.
5. Azure Functions communicates with Azure Cosmos DB.
6. Cosmos DB returns the requested product information.
7. Azure Functions sends the response to the frontend.
8. The frontend displays the product information to the user.

## 4. Azure Services Used

### Azure Static Web Apps

Hosts the frontend application and makes it accessible through a web browser.

### Azure Functions

Processes HTTP requests and executes the backend application logic.

### Azure Cosmos DB

Stores computer product information in a NoSQL database and provides data to the backend API.

## 5. Technologies

| Technology | Purpose |
|---|---|
| Microsoft Azure | Cloud platform |
| Azure Static Web Apps | Frontend hosting |
| Azure Functions | Backend API |
| Azure Cosmos DB | NoSQL database |
| REST API | Communication between frontend and backend |

## 6. Implementation Steps

The project is divided into the following stages:

1. Create and deploy the frontend using Azure Static Web Apps.
2. Create backend API endpoints using Azure Functions.
3. Create an Azure Cosmos DB account and database.
4. Add computer product information to the database.
5. Connect Azure Functions to Cosmos DB.
6. Connect the frontend to the backend API.
7. Test the complete application.

## 7. Project Structure

```text
azure-computer-store/
│
├── README.md
│
├── architecture/
│   └── architecture.png
│
├── frontend/
│
├── api/
│
└── docs/
```

The directory structure may change as development continues.

## 8. Learning Objectives

This project provides practical experience with:

- Hosting web applications on Microsoft Azure.
- Creating backend APIs with Azure Functions.
- Working with Azure Cosmos DB.
- Connecting frontend and backend applications.
- Understanding serverless architecture.
- Managing data between cloud services.


Actual costs depend on the selected service plans, resource configuration, and usage.

## 09. Project Status

**Status:** In development.

Implementation details, screenshots, and test results will be added as the project progresses.