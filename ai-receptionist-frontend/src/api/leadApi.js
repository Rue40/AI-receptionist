import { api } from "./config";

export const getLeads = async () => {
  const res = await api.get("/leads");
  return res.data;
};

export const addLead = async (leadData) => {
  const res = await api.post("/leads", leadData);
  return res.data;
};
