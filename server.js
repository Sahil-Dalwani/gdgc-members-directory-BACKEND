const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// CORS configuration - MUST be before routes
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const members = [
  {
    id: 1,
    name: "Sahil Dalwani",
    role: "Full Stack Developer",
    skills: ["React", "Node.js", "MongoDB"],
    bio: "Passionate about building scalable web applications and mentoring junior developers.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sahil",
    location: "Mumbai",
    email: "Sahil.Dalwani@gdgc.dev",
    github: "github.com/Sahil-Dalwani"
  },
  {
    id: 2,
    name: "Arjun Patel",
    role: "UI/UX Designer",
    skills: ["Figma", "Design Systems", "Prototyping"],
    bio: "Creating delightful user experiences with a focus on accessibility and modern design.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
    location: "Bangalore",
    email: "arjun.patel@gdgc.dev",
    github: "github.com/arjunpatel"
  },
  {
    id: 3,
    name: "Ananya Reddy",
    role: "Data Scientist",
    skills: ["Python", "Machine Learning", "TensorFlow"],
    bio: "Turning data into insights and building intelligent systems for real-world problems.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
    location: "Hyderabad",
    email: "ananya.reddy@gdgc.dev",
    github: "github.com/ananyareddy"
  },
  {
    id: 4,
    name: "Rohan Mehta",
    role: "DevOps Engineer",
    skills: ["Docker", "Kubernetes", "AWS"],
    bio: "Automating infrastructure and ensuring smooth deployments for high-traffic applications.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
    location: "Delhi",
    email: "rohan.mehta@gdgc.dev",
    github: "github.com/rohanmehta"
  },
  {
    id: 5,
    name: "Kavya Iyer",
    role: "Mobile Developer",
    skills: ["Flutter", "React Native", "iOS"],
    bio: "Building beautiful cross-platform mobile apps that users love to use every day.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya",
    location: "Chennai",
    email: "kavya.iyer@gdgc.dev",
    github: "github.com/kavyaiyer"
  },
  {
    id: 6,
    name: "Aditya Kumar",
    role: "Backend Developer",
    skills: ["Java", "Spring Boot", "PostgreSQL"],
    bio: "Designing robust APIs and microservices architecture for enterprise applications.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya",
    location: "Pune",
    email: "aditya.kumar@gdgc.dev",
    github: "github.com/adityakumar"
  },
  {
    id: 7,
    name: "Sneha Gupta",
    role: "Frontend Developer",
    skills: ["Vue.js", "CSS", "TypeScript"],
    bio: "Crafting pixel-perfect interfaces and smooth animations for modern web experiences.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
    location: "Mumbai",
    email: "sneha.gupta@gdgc.dev",
    github: "github.com/snehagupta"
  },
  {
    id: 8,
    name: "Vikram Singh",
    role: "Cloud Architect",
    skills: ["Azure", "Terraform", "Microservices"],
    bio: "Designing cloud-native solutions and optimizing infrastructure for performance.",
    photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram",
    location: "Bangalore",
    email: "vikram.singh@gdgc.dev",
    github: "github.com/vikramsingh"
  }
];

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'GDGC Members API',
    version: '1.0.0',
    endpoints: {
      getAllMembers: 'GET /members',
      getMemberById: 'GET /members/:id'
    }
  });
});

app.get('/members', (req, res) => {
  try {
    let filteredMembers = [...members];
    const { search, role, location } = req.query;

    if (search) {
      const searchLower = search.toLowerCase();
      filteredMembers = filteredMembers.filter(m => 
        m.name.toLowerCase().includes(searchLower) ||
        m.bio.toLowerCase().includes(searchLower) ||
        m.skills.some(s => s.toLowerCase().includes(searchLower))
      );
    }

    if (role) {
      filteredMembers = filteredMembers.filter(m => 
        m.role.toLowerCase() === role.toLowerCase()
      );
    }

    if (location) {
      filteredMembers = filteredMembers.filter(m => 
        m.location.toLowerCase() === location.toLowerCase()
      );
    }

    res.json({
      success: true,
      count: filteredMembers.length,
      data: filteredMembers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

app.get('/members/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid member ID'
      });
    }

    const member = members.find(m => m.id === id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: `Member with ID ${id} not found`
      });
    }

    res.json({
      success: true,
      data: member
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});