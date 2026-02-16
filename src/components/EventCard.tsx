import StudentList from "./StudentList"

type EventProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: number;
  registeredStudents: string[];
}

function EventCard({
  eventName,
  venue,
  date,
  organizer,
  capacity,
  registeredStudents,
}: EventProps) {
  return (
    <section>
      <h2>{eventName}</h2>
      <p><strong>Venue:</strong> {venue}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Organizer:</strong> {organizer}</p>
      <p><strong>Capacity:</strong> {capacity}</p>
      <p>
        <strong>Total Registered:</strong> {registeredStudents.length}
      </p>

      <StudentList students={registeredStudents} />
      <hr />
    </section>
  )
}

export default EventCard