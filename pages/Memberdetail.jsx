import { useParams } from "react-router-dom";
import { Avatar, Badge, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Memberdetail() {
    const [sort, setSort] = useState('due');
    const rows = useMemo(()=>[
      {id:1, title:'Spec docs', status:'In Progress', due:'Today'},
      {id:2, title:'Fix login', status:'Blocked', due:'Tomorrow'},
      {id:3, title:'QA pass', status:'Done', due:'Fri'},
    ],[]);
    const sorted = useMemo(()=>{
      if (sort==='due') return [...rows].sort((a,b)=>a.due.localeCompare(b.due));
      const order = { 'Blocked':0, 'In Progress':1, 'Done':2 };
      return [...rows].sort((a,b)=> order[a.status]-order[b.status]);
    },[rows, sort]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Team</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Member detail</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardBody className="p-5 flex items-center justify-between">
      <div className="flex items-center gap-4">
      <Avatar src="https://i.pravatar.cc/120?img=102" className="w-16 h-16" />
      <div>
      <p className="text-[var(--color-text)] font-semibold">Mia Park</p>
      <div className="flex items-center gap-2 mt-1">
      <Badge variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Contributor</Badge>
      <Badge variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Active</Badge>
      </div>
      </div>
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Edit profile</Button>
      </CardBody>
      </Card>
      </section>
  <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Tasks for Mia</p>
      <Button size="sm" variant="bordered" className="rounded-xl text-[var(--color-text)] border-[var(--color-border)]" onPress={()=> setSort(sort==='due'?'status':'due')}>Sort: {sort}</Button>
      </CardHeader>
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Member tasks" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DUE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {sorted.map((t)=> (
      <TableRow key={t.id} className="hover:bg-[var(--color-surface)]/40">
      <TableCell className="text-[var(--color-text)]">{t.title}</TableCell>
      <TableCell>
      <Chip size="sm" variant="flat" className={`${t.status==='Blocked'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]': t.status==='In Progress'?'bg-[var(--color-primary)]/20 text-[var(--color-primary)]':'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'} rounded-xl`}>{t.status}</Chip>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{t.due}</TableCell>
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
