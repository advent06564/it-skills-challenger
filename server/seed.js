const mongoose = require('mongoose');
const Scenario = require('./models/Scenario');
require('dotenv').config();

const initialScenarios = [
  {
    scenarioId: "net-001",
    difficulty: "Intermediate",
    category: "Networking",
    scenario: {
      title: "VLAN Mismatch on Trunk Link",
      description: "User A (VLAN 10) cannot ping User B (VLAN 20). Router-on-a-stick is configured, but traffic seems to be dropping at the switch link.",
      environment_data: {
        "switch_1_config": "interface gi0/1\n switchport mode trunk\n switchport trunk native vlan 10",
        "switch_2_config": "interface gi0/1\n switchport mode trunk\n switchport trunk native vlan 1"
      }
    },
    question: "What is the root cause of the communication failure?",
    options: [
      { id: "a", text: "IP Address mismatch on Router" },
      { id: "b", text: "Native VLAN mismatch causes traffic leaking or dropping" },
      { id: "c", text: "The trunk port is administratively down" },
      { id: "d", text: "VTP pruning is enabled" }
    ],
    correct_option_id: "b",
    explanation: "Native VLAN mismatch causes traffic leaking or mismatched tagging, often resulting in dropped packets on trunk links."
  },
  {
    scenarioId: "sec-001",
    difficulty: "Beginner",
    category: "Security",
    scenario: {
      title: "Suspicious Login Pattern",
      description: "An administrator notices multiple failed login attempts for the 'root' user from an external IP within 5 seconds.",
      environment_data: {
        "auth_log": "Feb 12 10:01:02 server sshd[1234]: Failed password for root from 192.168.1.50 port 45678 ssh2\nFeb 12 10:01:03 server sshd[1234]: Failed password for root from 192.168.1.50 port 45679 ssh2\nFeb 12 10:01:04 server sshd[1234]: Failed password for root from 192.168.1.50 port 45680 ssh2"
      }
    },
    question: "What type of attack is likely occurring?",
    options: [
      { id: "a", text: "DDoS Attack" },
      { id: "b", text: "Brute Force Attack" },
      { id: "c", text: "SQL Injection" },
      { id: "d", text: "Phishing" }
    ],
    correct_option_id: "b",
    explanation: "Rapid, repeated failed login attempts from a single source are characteristic of a brute force or credential stuffing attack."
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB for seeding...');
    await Scenario.deleteMany({});
    await Scenario.insertMany(initialScenarios);
    console.log('Database seeded successfully!');
    process.exit();
  })
  .catch(err => {
    console.error('Error seeding database:', err);
    process.exit(1);
  });
