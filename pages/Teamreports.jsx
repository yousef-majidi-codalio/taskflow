import { Avatar, Badge, Button, Card, CardBody, CardHeader, DatePicker, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Teamreports() {
    const [team, setTeam] = useState('all');
    const rows = useMemo(()=>[
      {id:1, name:'Alex Chen', avatar:'https://i.pravatar.cc/80?img=101', completed:34, ontime:92},
      {id:2, name:'Mia Park', avatar:'https://i.pravatar.cc/80?img=102', completed:29, ontime:88},
      {id:3, name:'Leo Diaz', avatar:'https://i.pravatar.cc/80?img=103', completed:22, ontime:74},
    ],[]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <Select label="Team" selectedKeys={team ? [team] : []} onSelectionChange={(k)=> setTeam(Array.from(k)[0] || '')} classNames={{trigger:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]'}}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="frontend">Frontend</SelectItem>
      <SelectItem key="backend">Backend</SelectItem>
      </Select>
      <DatePicker label="From" classNames={{inputWrapper:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]'}} />
      <DatePicker label="To" classNames={{inputWrapper:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]'}} />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Export</Button>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Team report" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">MEMBER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">COMPLETED</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ON-TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r)=> (
      <TableRow key={r.id}>
      <TableCell>
      <div className="flex items-center gap-3">
      <Avatar src={r.avatar} className="w-7 h-7" />
      <span className="text-[var(--color-text)] text-sm">{r.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{r.completed}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{r.ontime}%</TableCell>
      <TableCell>
      <Badge variant="flat" className={`rounded-xl ${r.ontime>85?'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]':'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'}`}>{r.ontime>85?'Excellent':'Needs focus'}</Badge>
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
