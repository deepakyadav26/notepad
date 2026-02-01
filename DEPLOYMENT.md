
# Deployment Guide: MyEditor

This guide outlines the professional steps to deploy "MyEditor" using **Vercel** (for the application) and **MongoDB Atlas** (for the database). This is the industry-standard "Serverless" stack for Next.js applications.

## Prerequisites

1.  A GitHub, GitLab, or Bitbucket account.
2.  The project code pushed to a repository on one of the above.

---

## Part 1: Database Setup (MongoDB Atlas)

Since your local database (`mongodb://127.0.0.1...`) lives on your computer, deployed servers cannot access it. You need a cloud database.

1.  **Create an Account**: Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up (the free tier is sufficient).
2.  **Create a Cluster**:
    *   Click "Build a Database".
    *   Select **M0 Sandbox** (Free).
    *   Choose a provider and region close to where you expect your users (e.g., AWS us-east-1).
    *   Click "Create".
3.  **Setup Security**:
    *   **Database User**: Create a username and strong password. **Write this password down**.
    *   **IP Access List**: For now, choose "Allow Access from Anywhere" (0.0.0.0/0) to ensure Vercel can connect. In a strictly enterprise environment, you would whitelist Vercel's IP ranges, but 0.0.0.0/0 is standard for serverless apps relying on password authentication.
4.  **Get Connection String**:
    *   Click "Connect".
    *   Choose "Drivers".
    *   Copy the string. It looks like: `mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`.
    *   Replace `<password>` with your actual password.

---

## Part 2: Application Deployment (Vercel)

Vercel is the creators of Next.js and offers the best hosting experience.

1.  **Push Code to GitHub**:
    *   Initialize git if you haven't:
        ```bash
        git init
        git add .
        git commit -m "Initial commit"
        ```
    *   Create a specific repo on GitHub and push your code there.

2.  **Connect to Vercel**:
    *   Go to [Vercel.com](https://vercel.com) and sign up/login with GitHub.
    *   Click "Add New..." -> "Project".
    *   Import your `my-editor` repository.

3.  **Configure Project**:
    *   Vercel detects Next.js automatically.
    *   **Environment Variables**: This is the CRITICAL step. Expand the "Environment Variables" section. Add the following:
        *   `MONGODB_URI`: Paste your connection string from Part 1.
            *   *Tip: Add your database name after the slash, e.g., `...mongodb.net/my-editor?retry...`*
        *   `JWT_SECRET`: Generate a long random string (e.g., use a password generator) for secure token signing.

4.  **Deploy**:
    *   Click "Deploy".
    *   Vercel will build your app. If successful, you will get a live URL (e.g., `https://my-editor-zeta.vercel.app`).

---

## Part 3: Post-Deployment Verification

1.  Visit your Vercel URL.
2.  Try to **Sign Up** (this tests the database write connection).
3.  Try to **Login** (tests database read and JWT generation).
4.  Create a **Note** (tests authenticated CRUD).

## Troubleshooting

-   **Build Failures**: Check the Vercel logs. Ensure `npm run build` works locally first.
-   **Database Errors**: Ensure your MongoDB user password doesn't contain special characters that break the URL connection string (or URL encode them). Check that "Network Access" in Atlas allows 0.0.0.0/0.

