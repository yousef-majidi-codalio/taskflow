import { Avatar, Badge, Button, Card, CardBody, CardHeader, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Teammembers() {
    const [sort, setSort] = useState('name');
    const list = useMemo(()=>[
      {id:1, name:'Alex Chen', role:'Owner', active:true, avatar:'https://i.pravatar.cc/80?img=101'},
      {id:2, name:'Mia Park', role:'Contributor', active:true, avatar:'https://i.pravatar.cc/80?img=102'},
      {id:3, name:'Leo Diaz', role:'Reviewer', active:false, avatar:'https://i.pravatar.cc/80?img=103'},
      {id:4, name:'Ana Gomes', role:'Contributor', active:true, avatar:'https://i.pravatar.cc/80?img=104'},
    ],[]);
    const sorted = useMemo(()=>[...list].sort((a,b)=> sort==='name'? a.name.localeCompare(b.name) : a.role.localeCompare(b.role)),[list, sort]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Members</p>
      <Button size="sm" variant="bordered" className="rounded-xl text-[var(--color-text)] border-[var(--color-border)]" onPress={()=> setSort(sort==='name'?'role':'name')}>Sort: {sort}</Button>
      </CardHeader>
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Members table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">NAME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {sorted.map((m)=> (
      <TableRow key={m.id} className="hover:bg-[var(--color-surface)]/40">
      <TableCell>
      <div className="flex items-center gap-3">
      <Avatar src={m.avatar} className="w-7 h-7" />
      <span className="text-[var(--color-text)] text-sm">{m.name}</span>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{m.role}</TableCell>
      <TableCell>
      <Badge variant="flat" className={`rounded-xl ${m.active?'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]':'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'}`}>{m.active?'Active':'Invited'}</Badge>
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
