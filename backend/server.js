const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const dataFilePath1 = path.join(__dirname, 'data.json');

app.use(bodyParser.json());
app.use(cors());

// Get all stores
app.get('/api/stores', (req, res) => {
  fs.readFile(dataFilePath1, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    res.send(JSON.parse(data));
  });
});

// Add a new store
app.post('/api/stores', (req, res) => {
  fs.readFile(dataFilePath1, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const stores = JSON.parse(data);
    const newStore = req.body;
    stores.push(newStore);
    fs.writeFile(dataFilePath1, JSON.stringify(stores, null, 2), (err) => {
      if (err) {
        res.status(500).send('Error writing data file');
        return;
      }
      res.send(newStore);
    });
  });
});

// Update a store
app.put('/api/stores/:id', (req, res) => {
  fs.readFile(dataFilePath1, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const stores = JSON.parse(data);
    const storeId = parseInt(req.params.id, 10);
    const updatedStore = req.body;
    const index = stores.findIndex(store => store.id === storeId);
    if (index === -1) {
      res.status(404).send('Store not found');
      return;
    }
    stores[index] = updatedStore;
    fs.writeFile(dataFilePath1, JSON.stringify(stores, null, 2), (err) => {
      if (err) {
        res.status(500).send('Error writing data file');
        return;
      }
      res.send(updatedStore);
    });
  });
});

// Delete a store
app.delete('/api/stores/:id', (req, res) => {
  fs.readFile(dataFilePath1, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const stores = JSON.parse(data);
    const storeId = parseInt(req.params.id, 10);
    const updatedStores = stores.filter(store => store.id !== storeId);
    fs.writeFile(dataFilePath1, JSON.stringify(updatedStores, null, 2), (err) => {
      if (err) {
        res.status(500).send('Error writing data file');
        return;
      }
      res.send({ id: storeId });
    });
  });
});



const dataFilePath = path.join(__dirname, 'cakedata.json');


// Get all cakes
app.get('/api/cakes', (req, res) => {
  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    res.send(JSON.parse(data));
  });
});

// Get cake by ID
app.get('/api/cakes/:id', (req, res) => {
  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const cakes = JSON.parse(data);
    const cakeId = req.params.id;
    const cake = cakes.find(c => c.id === cakeId);
    if (!cake) {
      res.status(404).send('Cake not found');
      return;
    }
    res.send(cake);
  });
});

// Add a new cake
app.post('/api/cakes', (req, res) => {
  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const cakes = JSON.parse(data);
    const newCake = req.body;

    // Generate a new ID
    const newId = cakes.length > 0 ? Math.max(...cakes.map(c => parseInt(c.id))) + 1 : 1;
    newCake.id = newId.toString();

    cakes.push(newCake);
    fs.writeFile(dataFilePath, JSON.stringify(cakes, null, 2), (err) => {
      if (err) {
        res.status(500).send('Error writing data file');
        return;
      }
      res.send(newCake);
    });
  });
});

// Update a cake
app.put('/api/cakes/:id', (req, res) => {
  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const cakes = JSON.parse(data);
    const cakeId = req.params.id;
    const updatedCake = req.body;
    const index = cakes.findIndex(cake => cake.id === cakeId);
    if (index === -1) {
      res.status(404).send('Cake not found');
      return;
    }
    cakes[index] = updatedCake;
    fs.writeFile(dataFilePath, JSON.stringify(cakes, null, 2), (err) => {
      if (err) {
        res.status(500).send('Error writing data file');
        return;
      }
      res.send(updatedCake);
    });
  });
});

// Delete a cake
app.delete('/api/cakes/:id', (req, res) => {
  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading data file');
      return;
    }
    const cakes = JSON.parse(data);
    const cakeId = req.params.id;
    const updatedCakes = cakes.filter(cake => cake.id !== cakeId);
    fs.writeFile(dataFilePath, JSON.stringify(updatedCakes, null, 2), (err) => {
      if (err) {
        res.status(500).send('Error writing data file');
        return;
      }
      res.send({ id: cakeId });
    });
  });
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});



// const express = require('express');
// const bodyParser = require('body-parser');
// const cors = require('cors');
// const fs = require('fs');
// const path = require('path');

// const app = express();
// const dataFilePath = path.join(__dirname, 'cakedata.json');

// app.use(bodyParser.json());
// app.use(cors());

// // Function to generate a unique ID
// const generateId = () => {
//   return '_' + Math.random().toString(36).substr(2, 9);
// };

// // Get all cakes
// app.get('/api/cakes', (req, res) => {
//   fs.readFile(dataFilePath, 'utf8', (err, data) => {
//     if (err) {
//       res.status(500).send('Error reading data file');
//       return;
//     }
//     res.send(JSON.parse(data));
//   });
// });

// // Get cake by ID
// app.get('/api/cakes/:id', (req, res) => {
//   fs.readFile(dataFilePath, 'utf8', (err, data) => {
//     if (err) {
//       res.status(500).send('Error reading data file');
//       return;
//     }
//     const cakes = JSON.parse(data);
//     const cakeId = req.params.id;
//     const cake = cakes.find(c => c.id === cakeId);
//     if (!cake) {
//       res.status(404).send('Cake not found');
//       return;
//     }
//     res.send(cake);
//   });
// });

// // Add a new cake
// app.post('/api/cakes', (req, res) => {
//   fs.readFile(dataFilePath, 'utf8', (err, data) => {
//     if (err) {
//       res.status(500).send('Error reading data file');
//       return;
//     }
//     const cakes = JSON.parse(data);
//     const newCake = req.body;
//     newCake.id = generateId(); // Generate a unique ID for the new cake
//     cakes.push(newCake);
//     fs.writeFile(dataFilePath, JSON.stringify(cakes, null, 2), (err) => {
//       if (err) {
//         res.status(500).send('Error writing data file');
//         return;
//       }
//       res.send(newCake);
//     });
//   });
// });

// // Update a cake
// app.put('/api/cakes/:id', (req, res) => {
//   fs.readFile(dataFilePath, 'utf8', (err, data) => {
//     if (err) {
//       res.status(500).send('Error reading data file');
//       return;
//     }
//     const cakes = JSON.parse(data);
//     const cakeId = req.params.id;
//     const updatedCake = req.body;
//     const index = cakes.findIndex(cake => cake.id === cakeId);
//     if (index === -1) {
//       res.status(404).send('Cake not found');
//       return;
//     }
//     cakes[index] = updatedCake;
//     fs.writeFile(dataFilePath, JSON.stringify(cakes, null, 2), (err) => {
//       if (err) {
//         res.status(500).send('Error writing data file');
//         return;
//       }
//       res.send(updatedCake);
//     });
//   });
// });

// // Delete a cake
// app.delete('/api/cakes/:id', (req, res) => {
//   fs.readFile(dataFilePath, 'utf8', (err, data) => {
//     if (err) {
//       res.status(500).send('Error reading data file');
//       return;
//     }
//     const cakes = JSON.parse(data);
//     const cakeId = req.params.id;
//     const updatedCakes = cakes.filter(cake => cake.id !== cakeId);
//     fs.writeFile(dataFilePath, JSON.stringify(updatedCakes, null, 2), (err) => {
//       if (err) {
//         res.status(500).send('Error writing data file');
//         return;
//       }
//       res.send({ id: cakeId });
//     });
//   });
// });

// const port = 3000;
// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });
