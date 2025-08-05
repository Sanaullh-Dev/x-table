import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [values, setValues] = useState([]);

  const initialValues = [
    { date: "2022-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-01", views: 100, article: "Article 1" },

    { date: "2023-09-02", views: 150, article: "Article 2" },

    { date: "2023-09-02", views: 120, article: "Article 3" },

    { date: "2020-09-03", views: 200, article: "Article 4" },
  ];

  useEffect(() => {
    setValues(initialValues);
  }, []);

  const handleSort = (type) => {
    if (type === "date") {
      const data = values.sort((a, b) => new Date(a.date) - new Date(b.date));
      setValues([...data]);
    } else if (type === "views") {
      const data = values.sort((a, b) => b.views - a.views);
      setValues([...data]);
    }
  };

  return (
    <div>
      <div>
        <button
          style={{
            marginRight: "10px",
            backgroundColor: "#4CAF50",
            color: "white",
          }}
          onClick={() => handleSort("date")}
        >
          Sort by Date
        </button>
        <button
          style={{
            marginRight: "10px",
            backgroundColor: "#2196F3",
            color: "white",
          }}
          onClick={() => handleSort("views")}
        >
          Sort by Views
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {values.map((item, index) => (
            <tr key={index}>
              <td>{item.date}</td>
              <td>{item.views}</td>
              <td>{item.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
