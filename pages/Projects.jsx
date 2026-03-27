import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Chip, Input, Pagination, Progress, Select, SelectItem } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Projects() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const all = useMemo(()=>[
      {id:1, name:'Launch website', status:'Active', progress:72, updated:'2h ago', members:['https://i.pravatar.cc/80?img=41','https://i.pravatar.cc/80?img=42','https://i.pravatar.cc/80?img=43']},
      {id:2, name:'Mobile app', status:'Active', progress:40, updated:'1d ago', members:['https://i.pravatar.cc/80?img=44','https://i.pravatar.cc/80?img=45']},
      {id:3, name:'Rebrand', status:'Paused', progress:18, updated:'3d ago', members:['https://i.pravatar.cc/80?img=46']},
      {id:4, name:'Data pipeline', status:'Completed', progress:100, updated:'5d ago', members:['https://i.pravatar.cc/80?img=47','https://i.pravatar.cc/80?img=48']},
      {id:5, name:'Marketing push', status:'Active', progress:55, updated:'8h ago', members:['https://i.pravatar.cc/80?img=49','https://i.pravatar.cc/80?img=50','https://i.pravatar.cc/80?img=51']},
      {id:6, name:'Security audit', status:'Active', progress:20, updated:'6h ago', members:['https://i.pravatar.cc/80?img=52']},
      {id:7, name:'Localization', status:'Paused', progress:30, updated:'2d ago', members:['https://i.pravatar.cc/80?img=53','https://i.pravatar.cc/80?img=54']},
      {id:8, name:'Payments v2', status:'Completed', progress:100, updated:'1w ago', members:['https://i.pravatar.cc/80?img=55']},
      {id:9, name:'Onboarding revamp', status:'Active', progress:64, updated:'4h ago', members:['https://i.pravatar.cc/80?img=56','https://i.pravatar.cc/80?img=57']},
    ],[]);
    const filtered = useMemo(()=> all.filter(p => (status==='all' || p.status.toLowerCase()===status) && p.name.toLowerCase().includes(query.toLowerCase())),[all, status, query]);
    const [page, setPage] = useState(1);
    const pageSize = 6;
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const pagedItems = useMemo(()=> filtered.slice((page-1)*pageSize, (page-1)*pageSize + pageSize), [filtered, page]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-end">
      <Input
      label="Search projects"
      value={query}
      onValueChange={setQuery}
      classNames={{
      base: "md:flex-1",
      inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Select
      label="Status"
      selectedKeys={status ? [status] : []}
      onSelectionChange={(keys)=> setStatus(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="active">Active</SelectItem>
      <SelectItem key="paused">Paused</SelectItem>
      <SelectItem key="completed">Completed</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>window.alert('Create project')}>New project</Button>
      </div>
      </section>
  <section className="rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pagedItems.map((p)=> (
      <Card key={p.id} className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)] hover:shadow-primary transition-shadow">
      <CardHeader className="p-4 flex items-center justify-between">
      <div>
      <p className="text-[var(--color-text)] font-semibold">{p.name}</p>
      <p className="text-[var(--color-text)]/60 text-xs">Updated {p.updated}</p>
      </div>
      <Chip size="sm" variant="flat" className={`${p.status==='Active'?'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]': p.status==='Paused'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]':'bg-[var(--color-primary)]/20 text-[var(--color-primary)]'} rounded-xl`}>{p.status}</Chip>
      </CardHeader>
      <CardBody className="p-4 pt-0 space-y-3">
      <div className="flex -space-x-2">
      {p.members.map((m,i)=> (<Avatar key={i} src={m} className="w-7 h-7 border-2 border-[var(--color-background)]" />))}
      </div>
      <Progress value={p.progress} aria-label="Project progress" classNames={{indicator:"bg-[var(--color-primary)]", track:"bg-[var(--color-border)]"}} />
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] w-full" onPress={()=>{ /* navigate */ }}>Open project</Button>
      </CardBody>
      </Card>
      ))}
      </div>

      <div className="flex justify-center pt-2">
      <Pagination total={pages} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </section>
      </div>
    </div>
  );
}
