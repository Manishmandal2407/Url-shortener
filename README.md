🟦 🔧 Tech Stack Used
Frontend
React.js
Vite
Tailwind CSS
Axios

Backend
Node.js
Express.js
MongoDB
Mongoose

Tools
UUID/Nanoid (to generate unique short IDs)
MongoDB Shell (mongosh) for querying

Postman for API testing
🔗 Project Features
🟨 1. Shorten Long URLs
Users can enter any long URL, and the system generates a unique short ID using NanoID.
🟫2. Redirect to Original URL
When someone visits the short URL:
🟥3. Visit Analytics (Click Tracking)
Each time someone clicks the short URL:
A timestamp is recorded in MongoDB
Total click count is updated
Visit history is stored in an array
🟧 4. Analytics Dashboard in the Frontend
You built a clean React UI where users can:
See the generated short URL
Copy the link
View Total Clicks
View Detailed Visit History with date & time
🟥 5. Fully Working Full-Stack Integration
Frontend → Backend (via Axios)
Backend → MongoDB
Short URL → Redirection
Analytics → Displayed in UI
Everything is connected correctly.
🔐 Data Model (MongoDB)
{
  shortId: String,
  redirectURL: String,
  visitHistory: [{
    timestamp: Date
  }]
}
This allows:
Short URL mapping
 🌐 Future Scope
You can also add in future:
Custom domain (like mani.link/xyz)
User login to manage URLs
QR code generation
Click heatmaps
Device/location analytics
Tracking user behavior

Viewing analytics
