const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Simple API
app.get('/api/health', (req,res) => {
  res.json({status:'ok'});
});

// Serve frontend build
app.use(express.static(path.join(__dirname,'..','frontend','dist')));

app.get('*', (req,res)=>{
  res.sendFile(path.join(__dirname,'..','frontend','dist','index.html'));
});

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
