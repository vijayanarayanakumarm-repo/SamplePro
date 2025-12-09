import React from "react";

function highlightMatch(text, query) {
  if (!query) return text;

  const regex = new RegExp(`(${query})`, "ig");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    regex.test(part) ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>
  );
}

const EmployeeTable=({ employees, searchText }) =>{
  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Role</th>
          <th style={styles.th}>Location</th>
        </tr>
      </thead>
      <tbody>
        {employees.length === 0 ? (
          <tr>
            <td colSpan="3" style={styles.noData}>
              No employees found
            </td>
          </tr>
        ) : (
          employees.map((emp) => (
            <tr key={emp.id}>
              <td style={styles.td}>{highlightMatch(emp.name, searchText)}</td>
              <td style={styles.td}>{emp.role}</td>
              <td style={styles.td}>{emp.location}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "8px",
  },
  th: {
    borderBottom: "1px solid #ddd",
    textAlign: "left",
    padding: "8px",
    background: "#f5f5f5",
  },
  td: {
    borderBottom: "1px solid #eee",
    padding: "8px",
    fontSize: "14px",
  },
  noData: {
    textAlign: "center",
    padding: "12px",
    color: "#777",
  },
};

export default EmployeeTable;



 
