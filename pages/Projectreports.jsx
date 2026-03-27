import { Badge, Button, Card, CardBody, CardHeader, DatePicker, Progress, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Projectreports() {
    const [project, setProject] = useState('all');
    const rows = useMemo(()=>[
      {id:1, name:'Website', status:'Active', progress:72},
      {id:2, name:'Mobile app', status:'Paused', progress:35},
      {id:3, name:'Payments v2', status:'Completed', progress:100},
    ],[]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <Select label="Project" selectedKeys={project ? [project] : []} onSelectionChange={(k)=> setProject(Array.from(k)[0] || '')} classNames={{trigger:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]'}}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="web">Website</SelectItem>
      <SelectItem key="mobile">Mobile app</SelectItem>
      </Select>
      <DatePicker label="From" classNames={{inputWrapper:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]'}} />
      <DatePicker label="To" classNames={{inputWrapper:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]'}} />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>{/* export */}}>Export</Button>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Projects report" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PROJECT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PROGRESS</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r)=> (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">{r.name}</TableCell>
      <TableCell>
      <Badge variant="flat" className={`rounded-xl ${r.status==='Active'?'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]': r.status==='Paused'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]':'bg-[var(--color-primary)]/20 text-[var(--color-primary)]'}`}>{r.status}</Badge>
      </TableCell>
      <TableCell>
      <Progress value={r.progress} classNames={{indicator:'bg-[var(--color-primary)]', track:'bg-[var(--color-border)]'}} aria-label="Progress" />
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
