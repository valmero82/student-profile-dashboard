import SkillBadge from './SkillBadge'
import { useState } from 'react'

function StudentCard({ name, age, course, location, bio, skills }) {
  const [showBio, setShowBio] = useState(true)

  let skillLevel

if (skills.length < 3) {
  skillLevel = 'Beginner'
} else if (skills.length <= 5) {
  skillLevel = 'Intermediate'
} else {
  skillLevel = 'Advanced'
}

const [isFavorite, setIsFavorite] = useState(false)

    return (

   <article className="student-card">
      <h2>{name}</h2>
      {isFavorite && <p>⭐ Favorite Student</p>}

      <p>Age: {age}</p>
      <p>Course: {course}</p>
      <p>Location: {location}</p>

     {showBio && <p>Bio: {bio}</p>}

<button onClick={() => setShowBio(!showBio)}>
  {showBio ? 'Hide Bio' : 'Show Bio'}
</button>

<button onClick={() => setIsFavorite(!isFavorite)}>

  {isFavorite ? 'Remove Favorite' : 'Mark as Favorite'}
</button>

      <h3>Skills</h3>

     <p>Skill Level: {skillLevel}</p>

<div className="skills">
  {skills.map((skill) => (
    <SkillBadge key={skill} skill={skill} />
  ))}
</div>
    </article>
  )
}

export default StudentCard