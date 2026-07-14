import { useEffect, useState } from "react";

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/quotes`)
      .then((res) => res.json())
      .then((data) => setQuotes(data))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quote Requests</h2>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Website Type</th>
            <th>Budget</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {quotes.map((q) => (
            <tr key={q._id}>
              <td>{q.name}</td>
              <td>{q.email}</td>
              <td>{q.websiteType}</td>
              <td>{q.budget}</td>
              <td>{q.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}