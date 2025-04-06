const updateSomeData = async (endPoint, id, newData) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ ...newData }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const updateAllData = async (endPoint, id, newData) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}/${id}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ ...newData }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const getDataById = async (endPoint, id) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const deleteData = async (endPoint, id) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}/${id}`, {
      method: "DELETE",
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const getAllData = async (endPoint) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const createData = async (endPoint, newData) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}`, {
      method: "POST",
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify({ ...newData }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};
export {
  updateSomeData,
  updateAllData,
  getDataById,
  deleteData,
  getAllData,
  createData,
};

const BASE_URL = "http://localhost:5000"; 
export async function updateDataById(type, id, data) {
  const response = await fetch(`${BASE_URL}/${type}/${id}`, {
    method: "PATCH", 
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Failed to update data");
  }
  return await response.json();
}