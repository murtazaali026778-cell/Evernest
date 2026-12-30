import axios from "axios";

export const refresh = async () => {
  const res = await axios.get("/api/v1/refresh");
  return res.data;
};
export const signUp = async (credentials) => {
  const res = await axios.post("/api/v1/signupAuthar", credentials);

  return res.data;
};

export const Login = async (credentials) => {
  const res = await axios.post("/api/v1/loginAuthar", credentials);

  return res.data;
};

export const AddProductFunction = async (data) => {
  const formData = new FormData();
  if (data.pic) {
    formData.append("pic", data.pic);
  }
  formData.append("name", data.name);
  formData.append("type", data.type);
  formData.append("price", String(data.price));
  formData.append("IsNewArrival", String(data.IsNewArrival));
  if (data.bool) {
    console.log("Updating");

    const res = await axios.patch(`/api/v1/update/${data.id}`, formData, {
      headers: {
        authorization: `Bearer ${data.Token}`,
      },
    });
    return res.data;
  }

  const res = await axios.post("/api/v1/addProduct", formData, {
    headers: {
      authorization: `Bearer ${data.Token}`,
    },
  });

  return res.data;
};

export const DeleteProductFunction = async (id) => {
  const res = await axios.delete(`/api/v1/DeleteProduct/${id}`);
  return res.data;
};

export const DeleteOrderFuncction = async (data) => {
  const res = await axios.delete(`/api/v1/deleteOrder/${data.id}`, {
    headers: {
      authorization: `Bearer ${data.Token}`,
    },
  });
  return res.data;
};

export const readOrders = async (pageParam = 1, Token) => {

  const res = await axios.get(`/api/v1/readOrders?limit=10&page=${pageParam}`, {
    headers: {
      authorization: `Bearer ${Token}`,
    },
    
    
  });
  
  
  
  
  return res.data.Orders;
};

export const UpdatedOrder = async (data) => {
  const res = await axios.patch(`/api/v1/updateOrder/${data.id}`,{
    Shipping:"complete"
  }, {
    headers: {
      authorization: `Bearer ${data.Token}`,
    },
  });
  return res.data;
};

export const LogoutFunction = async() =>{
  const res = axios.post('/api/v1/logout')
  return res.data
}