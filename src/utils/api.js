import axios from "axios";

axios.defaults.headers.common["Cache-Control"] = "no-cache";
axios.defaults.headers.common.Pragma = "no-cache";
axios.defaults.headers.common.Expires = -1;
axios.defaults.headers.common["Content-Type"] =
  "application/json; charset=utf-8";
axios.defaults.headers.common.Accept = "application/json";
const API_PREFIX = process.env.REACT_APP_SERVER_URL || "/api/products";
const axiosHandler = axios.create({
  baseURL: API_PREFIX,
});


export const get = async (url, config) => {
  return (await axiosHandler.get(url, config)).data;
};


export const post = async (url, data) => {
  return (await axiosHandler.post(url, data)).data;
};

export const put = async (url, data) => {
  return (await axiosHandler.put(url, data)).data;
};

export const deleteRec = async (url) => {
  return (await axiosHandler.delete(url)).data;
};

