# Important Links Manager App 🌐

**Developer:** **Nitin Dhurve** 👨‍💻  

Live App: [Silent Cormorant](https://silent-cormorant-416.convex.app/)  

This is a handy, user-friendly app designed to help anyone organize, save, and manage their important links in one place. Perfect for students, developers, or anyone who loves keeping things neat! ✨

---

## Built With 🛠️

- **Frontend:** [Vite](https://vitejs.dev/) (`app` directory)  
- **Backend:** [Convex](https://convex.dev/) (`convex` directory)  
- **Project Base:** [Chef](https://chef.convex.dev)  

This project is connected to the Convex deployment named [`silent-cormorant-416`](https://dashboard.convex.dev/d/silent-cormorant-416).

---

## Features ✨

- **User Authentication** – Sign in to manage your personal links.  
- **Add Links** – Save URLs with titles, descriptions, categories, and tags.  
- **Search & Filter** – Quickly find links by title or filter by category.  
- **Bookmark System** – Mark important links with stars.  
- **Categories & Tags** – Organize links with custom categories and tags.  
- **Edit & Delete** – Easily manage your saved links.  
- **Responsive Design** – Works perfectly on both desktop and mobile.

---

## How to Use 🔧

1. **Sign In** – Log in with your credentials to access your personal link collection.  
2. **Add Links** – Click the "Add Link" button and provide the title and URL (description, category, and tags are optional).  
3. **Search Links** – Type in the search box to quickly find links.  
4. **Filter Links** – Use the category dropdown to filter links.  
5. **Bookmark Links** – Click the star icon to mark important links.  
6. **Edit or Delete** – Use the pencil and trash icons on each card to manage your saved links.

---

## Screenshots 📸

> _Add your app screenshots here to showcase the UI._  
<img width="1914" height="885" alt="Screenshot From 2025-11-20 11-58-11" src="https://github.com/user-attachments/assets/9b22a0cc-ce24-47f7-8ca4-11d4cc3bfdfb" />
<img width="1914" height="885" alt="Screenshot From 2025-11-20 11-58-27" src="https://github.com/user-attachments/assets/7b968e29-be53-40fe-8b0d-8f4b32e1145a" />

---

## Project Structure 📁

- `app/` – Frontend code (Vite)  
- `convex/` – Backend code (Convex)  
- `convex/router.ts` – User-defined HTTP routes  
- `convex/http.ts` – Default Convex routes  

---

## App Authentication 🔑

Chef apps use [Convex Auth](https://auth.convex.dev/) with Anonymous auth for easy sign-in. You can modify this before deploying your app.

---

## Developing & Deploying 🚀

1. Clone the repo:

```bash
git clone https://github.com/nitinscodehub/important_links_manager_app.git
cd important_links_manager_app
npm install
npm run dev
