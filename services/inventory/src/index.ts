// import { express } from 'express';
import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
// const express = require('express');
const app = express();
dotenv.config();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

const PORT = process.env.PORT || 4002;

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "Inventory Service is healthy" });
});
app.get("/check", (_req, res) => {
  res.status(200).json({ status: "filling good" });
});
//404 handler
app.use((_req, res) => {
  res.status(404).json({ error: "Not Found" });
});

//error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

const ServiceName = process.env.SERVICE_NAME || "Inventory Service";

app.listen(PORT, () => {
  console.log(`${ServiceName} is running on port ${PORT}`);
});
