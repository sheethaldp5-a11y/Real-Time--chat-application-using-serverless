# 🚀 Real-Time Chat Application using Serverless Architecture 
 
 ## 📌 Overview 
 
 This project is a **real-time chat application** built using **AWS serverless services**. It enables users to send and receive messages instantly using WebSockets, without managing any servers. 
 
 --- 
 
 ## 🎯 Objective 
 
 To build a **real-time messaging application** using serverless architecture with: 
 
 * AWS Lambda 
 * API Gateway (WebSocket) 
 * DynamoDB 
 
 --- 
 
 ## 🛠️ Tech Stack 
 
 | Component     | Service                     | 
 | ------------- | --------------------------- | 
 | Frontend      | HTML, CSS, JavaScript       | 
 | Backend       | AWS Lambda (Node.js)        | 
 | API Layer     | API Gateway (WebSocket API) | 
 | Database      | DynamoDB                    | 
 | Communication | WebSockets                  | 
 
 --- 
 
 ## 🧱 Architecture 
 
 1. User connects via WebSocket (API Gateway) 
 2. `$connect` route stores connection ID in DynamoDB 
 3. User sends message → `sendMessage` route triggers Lambda 
 4. Lambda processes and broadcasts message to all connections 
 5. Messages appear instantly in UI 
 6. `$disconnect` removes connection from DB 
 
 --- 
 
 ## 📂 Project Structure 
 
 ``` 
 project-folder/ 
 │ 
 ├── index.html               # Frontend UI 
 │ 
 ├── lambda-code/ 
 │   ├── index.mjs           # Lambda handler (sendMessage) 
 │   ├── package.json 
 │   ├── node_modules/ 
 │ 
 ├── connectHandler          # Lambda for $connect 
 ├── disconnectHandler       # Lambda for $disconnect 
 ├── sendMessageHandler      # Lambda for sending messages 
 ``` 
 
 --- 
 
 ## ⚙️ Features 
 
 ✅ Real-time messaging using WebSockets 
 ✅ Serverless backend (no server management) 
 ✅ Scalable architecture using AWS 
 ✅ Instant message delivery 
 ✅ Clean chat UI 
 ✅ Duplicate message handling (fixed UX) 
 
 --- 
 
 ## 🔄 Workflow 
 
 1. User opens chat → WebSocket connects 
 2. Status shows **Connected** 
 3. User enters name & message 
 4. Message sent via WebSocket 
 5. Lambda processes message 
 6. Message broadcast to all users 
 7. Chat updates instantly 
 
 --- 
 
 ## 📸 Output 
 
 * Real-time chat interface 
 * Messages displayed instantly 
 * No page refresh required 
 
 --- 
 
 ## 🚀 How to Run 
 
 ### 1. Frontend 
 
 * Open `index.html` using Live Server or browser 
 
 ### 2. Backend (AWS) 
 
 * Create Lambda functions: 
 
   * `connectHandler` 
   * `disconnectHandler` 
   * `sendMessageHandler` 
 * Configure API Gateway (WebSocket) 
 * Set routes: 
 
   * `$connect` 
   * `$disconnect` 
   * `sendMessage` 
 * Deploy API 
 
 --- 
 
 ## ⚠️ Challenges Faced 
 
 * WebSocket connection errors 
 * Lambda dependency issues (`aws-sdk`) 
 * Incorrect handler configuration 
 * Message duplication in UI 
 * API Gateway route mapping 
 
 --- 
 
 ## ✅ Solutions 
 
 * Fixed WebSocket URL 
 * Used AWS SDK v3 
 * Corrected Lambda handler (`index.handler`) 
 * Fixed frontend message parsing 
 * Removed duplicate message rendering 
 
 --- 
 
 ## 📈 Future Enhancements 
 
 * 🔹 Chat history storage & retrieval 
 * 🔹 Online users list 
 * 🔹 Typing indicators 
 * 🔹 Message timestamps 
 * 🔹 Authentication system 
 * 🔹 Deploy frontend on AWS S3 
 
 --- 
 
 ## 🏁 Conclusion 
 
 This project demonstrates how to build a **scalable, real-time application** using AWS serverless architecture. It eliminates server management while ensuring high performance and real-time communication. 
 
 --- 
 
 ## 👩‍💻 Author 
 
 **Sheethal DP** 
 
 --- 
 
 ## ⭐ Acknowledgment 
 
 Built as part of learning **serverless architecture and real-time systems using AWS**. 
