import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import productsRoutes from "./src/routes/products.js";
import branchesRoutes from "./src/routes/branches.js";
import employessRoutes from "./src/routes/employees.js";
import providerRoutes from "./src/routes/providers.js";
import customerRoutes from "./src/routes/customers.js";
import registerCustomer from "./src/routes/registerCustomer.js";
import loginCustomers from "./src/routes/loginCustomer.js";
import logout from "./src/routes/logout.js";
import recoveryPassword from "./src/routes/recoveryPassword.js";
import limiter from "./src/middlewares/limiter.js";
import bannerRoutes from "./src/routes/Banners.js";
import cartRoutes from "./src/routes/cart.js";
import wompiRoutes from "./src/routes/wompi.js";
import deliveryDriversRoutes from "./src/routes/deliveryDrivers.js";
import eventRoutes from "./src/routes/Events.js";

//Ejecutar express
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],

    credentials: true,
  }),
);

app.use(cookieParser());

app.use(limiter);

app.use(express.json());

//Creamos los endPoints
app.use("/api/products", productsRoutes);
app.use("/api/branches", branchesRoutes);
app.use("/api/employees", employessRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/registerCustomers", registerCustomer);
app.use("/api/loginCustomers", loginCustomers);
app.use("/api/logout", logout);
app.use("/api/recoveryPassword", recoveryPassword);
app.use("/api/banners", bannerRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wompi", wompiRoutes);
app.use("/api/deliveryDrivers", deliveryDriversRoutes);
app.use("/api/events", eventRoutes);
export default app;
