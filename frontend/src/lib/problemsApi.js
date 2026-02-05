import axiosInstance from "./axios";

export const fetchProblems = async () => {
  const res = await axiosInstance.get("/problems");
  return res.data.problems;
};