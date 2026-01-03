// pages/department.js

export default function Department({ department }) {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{department.name}</h1>

      <h2>About Department</h2>
      <p>{department.description}</p>

      <h2>Faculty Members</h2>
      <ul>
        {department.faculty.map((member, index) => (
          <li key={index}>{member}</li>
        ))}
      </ul>

      <h2>Contact Information</h2>
      <p>Email: {department.contact.email}</p>
      <p>Phone: {department.contact.phone}</p>
    </div>
  );
}

export async function getStaticProps() {
  // Static data fetched at build time
  const department = {
    name: "Computer Science and Engineering – KL University",
    description:
      "The CSE department focuses on cutting-edge technologies, 
      .",
    faculty: [
      "Dr. A. Rao",
      "Dr. AV.rao",
      "Dr. MV.rao",
    ],
    contact: {
      phone : "999999",
      emain : "abc@gmai.com"
    }
  };

  return {
    props: {
      department
    }
  };
}
