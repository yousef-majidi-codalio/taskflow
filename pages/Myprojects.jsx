import { Avatar, Badge, Button, Card, CardBody, CardHeader, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo } from "react";

export default function Myprojects() {
    const items = useMemo(()=>[
      {id:1, name:'Launch website', role:'Owner', progress:72, avatar:'https://i.pravatar.cc/80?img=61'},
      {id:2, name:'Mobile app', role:'Reviewer', progress:40, avatar:'https://i.pravatar.cc/80?img=62'},
      {id:3, name:'Rebrand', role:'Contributor', progress:18, avatar:'https://i.pravatar.cc/80?img=63'},
    ],[]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Your projects</p>
      <Badge variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{items.length} active</Badge>
      </CardHeader>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table removeWrapper aria-label="My projects table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PROJECT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PROGRESS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {items.map((p)=> (
      <TableRow key={p.id} className="hover:bg-[var(--color-surface)]/40">
      <TableCell>
      <div className="flex items-center gap-3">
      <Avatar src={p.avatar} className="w-7 h-7" />
      <span className="text-[var(--color-text)] text-sm">{p.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{p.role}</TableCell>
      <TableCell>
      <Progress value={p.progress} classNames={{indicator:"bg-[var(--color-primary)]", track:"bg-[var(--color-border)]"}} aria-label="Progress" />
      </TableCell>
      <TableCell>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
