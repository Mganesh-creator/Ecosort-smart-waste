import api from "./api";

export const classifyImage = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const { data } = await api.post("/waste/classify", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const getWasteHistory = async () => {
  const { data } = await api.get("/waste/history");
  return data;
};
