
import RoomExperience from '../components/room/RoomExperience'

function HomePage() {
  return (
    <section className="home-page">
      <div className="home-intro">
        <p className="eyebrow">CLOUD · DEVOPS · SECURITY</p>

        <h1>The Working Lab, After Hours.</h1>

        <p>
          Build it. Break it. Secure it. Automate it.
        </p>
      </div>

      <RoomExperience />
    </section>
  )
}

export default HomePage
