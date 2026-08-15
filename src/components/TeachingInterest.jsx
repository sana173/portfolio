import { teachingInterests } from '../data/profile'

function TeachingInterest() {
  return (
    <section className="section container" id="teaching">
      <p className="section-label">Teaching Interest</p>
      <h2 className="section-title">Passion for teaching &amp; mentoring</h2>
      <ul className="list-plain">
        {teachingInterests.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default TeachingInterest
