import './App.css'

type EventProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: number;
  registeredStudents: string[];
};


type StudentListProps = {
  students: string[];
};


function StudentList({ students }: StudentListProps) {
  return (
    <ul>
      {students.map((name) => <li key={name}>{name}</li>)}
    </ul>
  );
}


function EventCard ({
  eventName,
  venue,
  date,
  organizer,
  capacity,
  registeredStudents,
}: EventProps) {
  return (
    <section className='event'>
    <h2>{eventName}</h2>
    <p><strong>Where: </strong>{venue}</p>
    <p><strong>Time: </strong>{date}</p>
    <p><strong>Hosted By: </strong>{organizer}</p>
    <p><strong>Student Participant: </strong>{capacity}</p>


    <section className='name'>
      <h2>Registered Students</h2>
      <StudentList students = {registeredStudents}/>


    <section className='student'>


    </section>
      </section>
    </section>
  )
}




export default function App() {
  const events: EventProps[] = [
    {
      eventName: "Tech Symposium",
      venue: "University of Baguio Gym",
      date: "2026-02-24",
      organizer: "IT Department",
      capacity: 150,
      registeredStudents: ["Romeo", "Mara", "Remalyn", "Erika"]
    },
    {
      eventName: "Art Galleries",
      venue: "Camp John Hay Theater",
      date: "2026-05-27",
      organizer: "University of Baguio",
      capacity: 300,
      registeredStudents: ["Jero", "Sabrina", "Olivia", "Taylor", "Jason"]
    },
    {
    eventName: "Fitness Class",
    venue: "University of Baguio Gym",
    date: "2026-02-28",
    organizer: "STELA Department",
    capacity: 150,
    registeredStudents: ["Gracie", "TJ", "Micah"]
    }
  ];




  return (
    <>
    <header>
      <h1>University Event Registration Dashboard</h1>
    </header>
   
    <main>
    {events.map((event) => (
          <EventCard key={event.eventName} {...event} />
        ))}
    </main>
    </>
  )
}
