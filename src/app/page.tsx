"use client";
import { Card, Button, PageRoot, CardStack } from "../component/button";

export default function Page() {
  return (
    <PageRoot>
      <CardStack>

        {/* Card normal */}
        <Card>
          <Card.header>Judul Card</Card.header>
          <Card.main>Konten card di sini — tampilan default tanpa state apapun.</Card.main>
          <Card.action>
            <Button>Lihat Detail</Button>
            <Button intent="ghost">Batal</Button>
          </Card.action>
          <Card.footer>Updated 2 hours ago</Card.footer>
        </Card>

        {/* Card selected */}
        <Card selected>
          <Card.header>Card Terpilih</Card.header>
          <Card.main>Card ini punya state selected — border biru muncul otomatis.</Card.main>
          <Card.action>
            <Button intent="secondary" size="sm">Detail</Button>
            <Button intent="outline" size="sm">Edit</Button>
          </Card.action>
          <Card.footer>Updated 5 minutes ago</Card.footer>
        </Card>

        {/* Card disabled */}
        <Card disabled>
          <Card.header>Card Nonaktif</Card.header>
          <Card.main>Card ini punya state disabled — tidak bisa diklik.</Card.main>
          <Card.action>
            <Button disabled>Tidak Bisa Klik</Button>
          </Card.action>
          <Card.footer>Updated yesterday</Card.footer>
        </Card>

      </CardStack>
    </PageRoot>
  );
}