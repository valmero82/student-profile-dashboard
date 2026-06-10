import StudentCard from './components/StudentCard'
import Counter from './components/Counter'
import './App.css'


const students = [
  {
    id: 1,
    name: 'Ada Johnson',
    age: 21,
    course: 'React Development',
    location: 'Lagos, Nigeria',
    bio: 'I am learning frontend development.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 2,
    name: 'Tunde Bello',
    age: 24,
    course: 'Backend Development',
    location: 'Abuja, Nigeria',
    bio: 'I enjoy building APIs and working with databases.',
    skills: ['Node.js', 'Express', 'PostgreSQL'],
  },
  {
    id: 3,
    name: 'Mary Okafor',
    age: 19,
    course: 'UI/UX and Frontend',
    location: 'Port Harcourt, Nigeria',
    bio: 'I love designing and building beautiful user interfaces.',
    skills: ['Figma', 'HTML', 'CSS', 'React', 'Tailwind', 'JavaScript'],
  },
]

function App() {
  return (
    <main>
      <h1>Student Profile Dashboard</h1>

     <div className="student-grid">
  {students.map((student) => (
    <StudentCard
      key={student.id}
      name={student.name}
      age={student.age}
      course={student.course}
      location={student.location}
      bio={student.bio}
      skills={student.skills}
    />
  ))}
</div>
      <Counter />
    </main>
  )
}

export default App