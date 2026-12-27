import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AZ Slot Booking",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "az-booking",
  });
});

app.get("/mentors",(req, res) => {
res.status(200).json(
  [
    {subject:"Graphs",name:"Abhi"},
    {subject:"DP",name:"Teja"}
  ]
);
});

app.get("/slots", (req, res) => {
    res.status(200).json([
        { id: 1, time: "10:00", available: true },
        { id: 2, time: "11:00", available: true },
        { id: 3, time: "12:00", available: true }
    ]);
});
export default app;
