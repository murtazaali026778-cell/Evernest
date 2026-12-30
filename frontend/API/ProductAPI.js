import axios from "axios";

export async function fetchNewArrivals() {
  const response = await axios.get("/api/v1/product?IsNewArrival=true");
  return response.data;
}
 export const fetchSpecificProduct=async(id)=> {
  const response = await axios.get(`/api/v1/product?id=${id}`);
  return response.data;
}







export const arrangeProduct = async (type, PTR, pageParam ) => {
  
  
  
  const URL =
    type === "all"
      ? "/api/v1/product?all=true"
      : `/api/v1/product?type=${type}`;
  const IfIncludeSearch = PTR.length != 0 ? "&search=" : "";
  const ArrangedData = await axios.get(
    (URL + IfIncludeSearch + String(PTR).toLowerCase()).trim() +
      `&limit=20&page=${pageParam}`,
  );

  return ArrangedData.data;
};
