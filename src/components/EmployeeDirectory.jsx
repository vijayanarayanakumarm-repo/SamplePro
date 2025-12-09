import React, { useState } from "react";
import { EMPLOYEES } from "../Data";
import SearchBar from "./SearchBar";
import EmployeeTable from "./EmployeeTable";

const EmployeeDirectory=() =>{
  const [searchText, setSearchText] = useState("");
  const [employees, setEmployees] = useState(EMPLOYEES);

  const handleSearchChange = (value) => {
    setSearchText(value);
  };

  const handleSort = () => {
    const sorted = [...employees].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setEmployees(sorted);
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
   //  <div>Vijay</div>
    <div style={styles.container} >
      <h2 style={styles.title}>Employee Directory</h2>
      <SearchBar
        searchText={searchText}
        onSearchChange={handleSearchChange}
        onSort={handleSort}
      />
        <EmployeeTable employees={filteredEmployees} searchText={searchText} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "24px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    fontFamily: "sans-serif",
    color:"Blue"
  },
  title: {
    marginBottom: "16px",
  },
};

export default EmployeeDirectory;
