import React from "react";
import { Card, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { deleteEmployee } from "../redux/employeeSlice";

const EmployeeCard = ({ employee }) => {
  const dispatch = useDispatch();

  return (
    <Card className="m-3 shadow" style={{ width: "18rem" }}>
      <Card.Img variant="top" src={employee.profilePic} />
      <Card.Body>
  <Card.Title>{employee.name}</Card.Title>
  <Card.Text>
    <b>ID:</b> {employee.id} <br />
    <b>Age:</b> {employee.age} <br />
    <b>Role:</b> {employee.designation}
  </Card.Text>
  <Button
    variant="danger"
    onClick={() => dispatch(deleteEmployee(employee.id))}
  >
    Delete
  </Button>
</Card.Body>

    </Card>
  );
};

export default EmployeeCard;
