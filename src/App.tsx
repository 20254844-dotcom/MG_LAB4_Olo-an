import EventCard from "./components/EventCard"

function App() {
  const events = [
    {
      eventName: "Teko Nologia",
      venue: "F Building",
      date: "December 25, 2026",
      organizer: "SIT Department",
      capacity: 100,
      registeredStudents: [
        "Abdulbari Panansar",
        "Marc Saydoven",
        "Lebron James",
        "Sarah Geronimo",
        "Mark Rober"
        
      ]
    },
    
    {
      eventName: "Battle of the Bands",
      venue: "Gymnasium (Building D)",
      date: "November 1, 2026",
      organizer: "School Clubs (Music Club and etc.)",
      capacity: 200,
      registeredStudents: [
        "Justin Bieber",
        "Liza Soberano",
        "Kendrick Lamar",
        "Adrienne Lenker",
        "Bamboo"
      ]
    },
    
    {
      eventName: "Leadership Seminar",
      venue: "Conference Hall Building A",
      date: "February 31, 2026",
      organizer: "Student Affairs Office",
      capacity: 80,
      registeredStudents: [
        "Donald Trump",
        "Sadam Hussein",
        "Khalid Kashmiri",
        "Rodrigo Duterte", 
        "Mr. Beast"


      ]
    }
  ]

  return (
    <>
      <header>
        <h1>University Event Registration Dashboard</h1>
        <hr />
      </header>

      <main>
        {events.map((event, index) => 
        (
          <EventCard
            key={index}
            eventName={event.eventName}
            venue={event.venue}
            date={event.date}
            organizer={event.organizer}
            capacity={event.capacity}
            registeredStudents={event.registeredStudents}
          />
        )
        )}
      </main>
    </>
  )
}

export default App