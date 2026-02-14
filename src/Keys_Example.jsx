const students = [
  { id: 1, name: "Harshal" },
  { id: 2, name: "Satyarth" },
  { id: 3, name: "Shivam" },
  { id: 4, name: "Satyarth" },
];

function Keys_example() {
  return (
    <div>
      {students.map((student) => (
        <h3 key={student.id}>{student.name}</h3>
      ))}
    </div>
  );
}

export default Keys_example;
