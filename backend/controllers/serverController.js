const Server = require('../models/server');

exports.createServer = async (req, res) => {
  try {
    const {
      id, // optional: generate manually or let frontend/backend provide it
      name,
      ram,
      disk,
      processor,
      os,
      status,
      last_update,
      vm_username,
      vm_password,
      av_username,
      av_password,
    } = req.body;

    const newServer = {
      id: id || Date.now().toString(), // fallback ID if needed
      name,
      ram,
      disk,
      processor,
      os,
      status, 
      last_update: new Date(),
      vm_username,
      vm_password,
      av_username,
      av_password,
      
    };


    const [created] = await Server.create(newServer);
    res.status(201).json(created);
  } catch (err) {
    console.error('Error creating server:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getServers = async (req, res) => {
  try {
    const servers = await Server.getAll();
    res.status(200).json(servers);
  } catch (error) {
    console.error('Error fetching servers:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
