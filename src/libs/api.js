// ochi
const updateSomeData = async (endPoint, id, newData) => {
  try {
    const response = await fetch(`http://localhost:5000/${endPoint}/${id}`, {
      // เพิ่มต่อท้าย property ที่มีอยู่เดิม หรือแก้ property เดิม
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

