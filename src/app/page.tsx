"use client";
import { Card, Button } from "../component/button";

export default function Page() {
  return (
    <Card selected>
      <Card.header>Judul Card</Card.header>
      <Card.body>Konten card di sini</Card.body>
      <Card.action>
        <Button>Lihat Detail</Button>
      </Card.action>
      <Card.footer>Updated 2 hours ago</Card.footer>
    </Card>
  );
}