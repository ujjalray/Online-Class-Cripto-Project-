import React from "react";
import Card from 'react-bootstrap/Card';



export default function () {
  return (
    <div>
      <Card className="bg-dark text-white">
        <Card.Img src="https://i.pinimg.com/736x/fa/e3/5c/fae35c83f99cd5aecdc85a6ae843c5ea.jpg" alt="Card image" />
        <Card.ImgOverlay>
          <Card.Title>Card title</Card.Title>
          <Card.Text>
            This is a wider card with supporting text below as a natural lead-in
            to additional content. This content is a little bit longer.
          </Card.Text>
          <Card.Text>Last updated 3 mins ago</Card.Text>
        </Card.ImgOverlay>
      </Card>
    </div>
  );
}
