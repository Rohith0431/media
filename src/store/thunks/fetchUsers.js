import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await axios.get("http://localhost:3005/users");
  await pause(90000); // DEV ONLY: Simulate network delay
  return response.data;
});

// DEV ONLY: To simulate a delay, uncomment the following lines
const pause = (duration) =>
  new Promise((resolve) => setTimeout(resolve, duration));

export { fetchUsers };
