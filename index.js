const userId = 1; 
const updatedData = {
  name: 'Joekins',
  password: '123',
  role: 'pasien'
};

fetch(`http://localhost:3000/users/${userId}`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(updatedData)
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));