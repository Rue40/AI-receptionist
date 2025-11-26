// src/services/leadService.js
import * as leadModel from "../models/leadModel.js";

export const createLead = async (leadData) => {
  // You can add logic here before saving
  // e.g. validate data, check for duplicates, format numbers
  return await leadModel.insertLead(leadData);
};

export const getAllLeads = async () => {
  return await leadModel.fetchLeads();
};
