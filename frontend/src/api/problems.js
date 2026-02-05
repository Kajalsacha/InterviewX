import api from "../lib/axios";

export const getProblems = async () => {
  const res = await api.get("/problems");
  return res.data;
};
