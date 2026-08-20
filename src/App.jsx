import React from 'react';
import ProfileCard from './ProfileCard'; 
import './App.css';

function App() {
  
const profiles = [
    {
      id: 1,
      name: "Kavitha Raman",
      age: 26,
      bio: "Senior Frontend Developer specializing in React and UI/UX.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      name: "Suresh Kumar",
      age: 29,
      bio: "Backend Systems Architect working with Node.js and Python.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      name: "Ananya Sharma",
      age: 24,
      bio: "Product Designer passionate about accessible design systems.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 4,
      name: "Rahul Verma",
      age: 31,
      bio: "Full Stack Engineer delivering scalable cloud applications.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 5,
      name: "Priya Nair",
      age: 27,
      bio: "Data Scientist building predictive AI models for fintech.",
      image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 6,
      name: "Karthik Rajan",
      age: 28,
      bio: "Mobile Developer focused on iOS and Cross-platform Apps.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 7,
      name: "Divya Patel",
      age: 25,
      bio: "Digital Marketing Strategist & Brand Communications Lead.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 8,
      name: "Arun Prakash",
      age: 32,
      bio: "DevOps Specialist managing Kubernetes and AWS infrastructure.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 9,
      name: "Meena Sundaram",
      age: 26,
      bio: "Cybersecurity Analyst keeping enterprise applications secure.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 10,
      name: "Vijay Anand",
      age: 34,
      bio: "Technical Project Manager driving Agile engineering teams.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 11,
      name: "Sneha Reddy",
      age: 23,
      bio: "Associate Software Engineer exploring modern Web3 technologies.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 12,
      name: "Prakash Joseph",
      age: 30,
      bio: "QA Automation Engineer focused on end-to-end testing.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <div className="app-container">
      <h1 className="title">User Profiles</h1>
      
      
      <div className="card-grid">
        {profiles.map((person) => (
          <ProfileCard
            key={person.id}
            name={person.name}
            age={person.age}
            bio={person.bio}
            image={person.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
