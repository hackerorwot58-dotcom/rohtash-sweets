# Rohtash Sweets

Full-stack MERN e-commerce project for Rohtash Sweets.

## Project structure

- `frontend/`: React, Vite, Tailwind CSS, Redux Toolkit, and React Router
- `backend/`: Express, Mongoose, JWT authentication, and REST APIs

## Local setup

You need Node.js 20+ and a MongoDB instance (local MongoDB or MongoDB Atlas).

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

### Backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
# Set MONGODB_URI and a long random JWT_SECRET in .env before continuing.
npm run dev
```

In a second backend terminal, seed sample categories, products and demo accounts:

```powershell
cd backend
npm run seed
```

The seed is safe to rerun and does not delete existing data. Set unique `ADMIN_EMAIL` and `ADMIN_PASSWORD` values in `.env` before seeding. To create a demo customer, also set `DEMO_CUSTOMER_EMAIL`, `DEMO_CUSTOMER_PASSWORD`, and optionally `DEMO_CUSTOMER_PHONE`. These credentials are deliberately not committed to the project.

The API health endpoint is available at `http://localhost:5000/api/health`. Its JSON reports database and JWT configuration status. Without MongoDB, the storefront uses an explicitly labeled sample catalog; account, admin, order, contact, and newsletter operations require database setup. Checkout currently supports Cash on Delivery only; no online payment provider is configured. Product image upload requires the Cloudinary credentials in `.env`; local sample images work without Cloudinary.

Public store phone, email, and opening hours are configured in `frontend/src/data/businessInfo.js`. Add a verified store address before publishing a location or map.

## Publish a website preview with GitHub Pages

The `Deploy storefront to GitHub Pages` workflow builds and publishes the frontend when changes are pushed to `main`, and attempts to enable Pages automatically. If GitHub blocks that setup, open the repository **Settings → Pages** and set the source to **GitHub Actions**. The public preview will be available at `https://hackerorwot58-dotcom.github.io/rohtash-sweets/` after the workflow succeeds.

Use this storefront workflow for publishing; a generic Jekyll Pages workflow would publish the repository README instead of the Vite website.

This publishes only the storefront frontend. It uses sample products; database-backed accounts, orders, and contact messages remain unavailable until the backend and MongoDB are hosted and configured.

## Enable public account registration

The GitHub Pages preview is frontend-only. To enable registration and serve the full site from one origin, this repository includes a Render Blueprint in `render.yaml` that builds the frontend and runs the Express API together.

1. Create a free MongoDB Atlas cluster and database user. Add the connection URI as the `MONGODB_URI` environment variable when Render prompts for it. Keep the database password private.
2. In Render, choose **New → Blueprint**, connect this GitHub repository, and deploy the `render.yaml` blueprint. Render generates `JWT_SECRET` automatically.
3. After the Render service is live and `/api/health` reports `"database": "connected"`, open the Render service URL to create a customer account. This is the live full-stack site; the GitHub Pages URL remains a demo preview.

Do not expose database credentials or JWT secrets in frontend variables, source files, or chat messages.

## Environment configuration

`backend/.env.example` lists supported variables. Keep `.env` private and never commit credentials. Generate a strong JWT secret before using authentication.

## Storefront image credits

The sample storefront uses locally hosted photographs so product images still load when external image hosts are unavailable. The four original Unsplash images are:

- [Boondi laddu](https://unsplash.com/photos/wwgulilpmlg) by [Prachi Palwe](https://unsplash.com/@prachipalwe)
- [Kaju katli](https://unsplash.com/photos/JnIsuk9c06U) and [gulab jamun](https://unsplash.com/photos/bm1dJYcGJLw) by [Gaurav Kumar](https://unsplash.com/@countingframez)
- [Rasgulla](https://unsplash.com/photos/XH0XpbicHAo) by [Mustafa Fatemi](https://unsplash.com/@solaticace)

Additional product photographs are from Pexels and are used under the [Pexels license](https://www.pexels.com/license/):

- [Kaju Roll](https://www.pexels.com/photo/delicious-indian-sweet-kaju-roll-with-pistachio-39959158/) and [Sandesh](https://www.pexels.com/photo/closeup-of-delicious-indian-sandesh-with-pistachios-39959151/) by Jahratreza
- [Gajar Halwa](https://www.pexels.com/photo/top-view-of-gajorer-halwa-dessert-20446403/) by Jack Baghel
- [Coconut Laddu](https://www.pexels.com/photo/coconut-laddu-in-coconut-shells-traditional-sweet-34153206/) by Masuma Rahaman
- [Malpua](https://www.pexels.com/photo/malpua-18488303/), [Imarti](https://www.pexels.com/photo/traditional-indian-sweets-imrati-18488314/) and [Dhoda Barfi](https://www.pexels.com/photo/dhoda-18488306/) by Gaurav Kumar
- [Modak](https://www.pexels.com/photo/colorful-food-in-pot-8887075/) by Lara Jameson
- [Kalakand](https://www.pexels.com/photo/traditional-indian-kalakand-sweets-with-silver-foil-38883078/) by Mangalam Bhargava
- [Kheer](https://www.pexels.com/photo/traditional-indian-kheer-in-ceramic-bowl-31109623/) by Deep Dasgupta
- [Sooji Halwa](https://www.pexels.com/photo/traditional-indian-sweet-sooji-halwa-with-nuts-39572208/) and [Jalebi with Rabri](https://www.pexels.com/photo/delicious-jalebi-served-with-creamy-rabri-39852756/) by Jahratreza
- [Soan Papdi](https://www.pexels.com/photo/photo-of-delicious-dessert-14723140/) by Divya Jain

Additional product and category photographs are hosted locally from Wikimedia Commons:

- [Milk Cake](https://commons.wikimedia.org/wiki/File:MilkCake_HomeMade_Mumbai.jpg) by Shah Naisargi (CC BY-SA 4.0)
- [Peda](https://commons.wikimedia.org/wiki/File:Indian_Sweet_Dessert_Peda_in_a_glass_plate.jpg) by Prashant Sahu (CC BY-SA 4.0)
- [Besan Laddu](https://commons.wikimedia.org/wiki/File:Besan_laddu_in_West_Bengal,_India,_photographed_on_May_9,_2024.jpg) (CC0)
- [Jalebi](https://commons.wikimedia.org/wiki/File:Jalebi_2.jpg) (Public domain)
- [Balushahi](https://commons.wikimedia.org/wiki/File:Balushahi-_Home_made_in_Jalpaiguri-_WB-_02.jpg) by Bedatroyee Routh (CC BY-SA 4.0)
- [Dry Fruit Barfi](https://commons.wikimedia.org/wiki/File:Dry_fruit_cashew_burbi.jpg) by Thamizhpparithi Maari (CC BY-SA 4.0)
- [Assorted sweets gift box](https://commons.wikimedia.org/wiki/File:Assorted_Sweets_Box_02.jpg) by Nizil Shah (CC BY-SA 4.0)
- [Namkeen mix](https://commons.wikimedia.org/wiki/File:Bombaymix.jpg) (Public domain)

The Rasmalai photograph is [Quick Rasmalai](https://www.flickr.com/photos/63585301@N08/10555623624/) by [easycooking](https://www.flickr.com/photos/63585301@N08/), used under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
