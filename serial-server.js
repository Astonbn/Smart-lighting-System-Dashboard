const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { SerialPort } = require('serialport');

const app = express();
const port = 4000;

// Replace this with your actual COM port (e.g., 'COM17' on Windows)
const arduinoPort = new SerialPort({ path: 'COM15', baudRate: 9600 });

app.use(cors()); // Enable CORS for all origins
app.use(bodyParser.json());

let latestSensorStatus = {
  motion: false,
  lightLevel: 'low'
};

arduinoPort.on('data', (data) => {
  const message = data.toString().trim();
  if (message.includes('motion:')) {
    latestSensorStatus.motion = message.includes('motion:1');
  }
  if (message.includes('light:')) {
    latestSensorStatus.lightLevel = message.includes('light:high') ? 'high' : 'low';
  }
});

app.get('/sensor-status', (req, res) => {
  res.json(latestSensorStatus);
});

app.post('/toggle', (req, res) => {
  const { command } = req.body;

  if (['0', '1', '2'].includes(command)) {
    arduinoPort.write(command, (err) => {
      if (err) {
        console.error('Error writing to serial:', err.message);
        return res.status(500).send('Serial write failed');
      }
      console.log(`Sent command: ${command}`);
      res.send('Command sent');
    });
  } else {
    res.status(400).send('Invalid command');
  }
});

app.listen(port, () => {
  console.log(`Serial server listening on http://localhost:${port}`);
});
