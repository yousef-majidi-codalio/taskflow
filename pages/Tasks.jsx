import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Progress, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Tasks() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const [tab, setTab] = useState('all');
    const [sort, setSort] = useState('due');
    const [selected, setSelected] = useState(new Set());
    const rows = useMemo(()=>[
      {id:1, title:'Spec docs', assignee:'Alex', avatar:'https://i.pravatar.cc/80?img=91', status:'In Progress', due:'Today'},
      {id:2, title:'Fix login', assignee:'Mia', avatar:'https://i.pravatar.cc/80?img=92', status:'Blocked', due:'Tomorrow'},
      {id:3, title:'QA pass', assignee:'Leo', avatar:'https://i.pravatar.cc/80?img=93', status:'Done', due:'Fri'},
      {id:4, title:'Design tweaks', assignee:'Ana', avatar:'https://i.pravatar.cc/80?img=94', status:'In Progress', due:'Mon'},
    ],[]);
    const sorted = useMemo(()=>{
      if (sort==='due') return [...rows].sort((a,b)=>a.due.localeCompare(b.due));
      const order = { 'Blocked':0, 'In Progress':1, 'Done':2 };
      return [...rows].sort((a,b)=> order[a.status]-order[b.status]);
    },[rows, sort]);
    function toggleSelect(id, v){
      setSelected(prev=>{ const n = new Set(prev); v ? n.add(id) : n.delete(id); return n; });
    }
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-end">
      <Input
      label="Search tasks"
      value={query}
      onValueChange={setQuery}
      classNames={{
      base: "lg:flex-1",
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
      <SelectItem key="todo">To do</SelectItem>
      <SelectItem key="inprogress">In progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      <Tabs selectedKey={tab} onSelectionChange={setTab} classNames={{
      tabList:"bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-1",
      cursor:"bg-[var(--color-primary)]/20 rounded-lg",
      tab:"rounded-lg text-[var(--color-text)]",
      tabContent:"group-data-[selected=true]:text-[var(--color-text)]"
      }}>
      <Tab key="all" title="All" />
      <Tab key="mine" title="Assigned to me" />
      <Tab key="overdue" title="Overdue" />
      </Tabs>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">
      <span className="flex items-center gap-2 text-[var(--color-text)]"><AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" /> Bulk actions</span>
      </Button>
      </div>
      </section>
  <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">All tasks</p>
      <div className="flex items-center gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl text-[var(--color-text)] border-[var(--color-border)]" onPress={()=>setSort(sort==='due'?'status':'due')}>Sort: {sort}</Button>
      {selected.size>0 && <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Update {selected.size} selected</Button>}
      </div>
      </CardHeader>
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Tasks table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">SELECT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ASSIGNEE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DUE</TableColumn>
      </TableHeader>
      <TableBody>
      {sorted.map((t)=> (
      <TableRow key={t.id} className="hover:bg-[var(--color-surface)]/40">
      <TableCell className="text-[var(--color-text)]"><Checkbox isSelected={selected.has(t.id)} onValueChange={(v)=>toggleSelect(t.id, v)} /></TableCell>
      <TableCell className="text-[var(--color-text)]">{t.title}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Avatar src={t.avatar} className="w-6 h-6" />
      <span className="text-[var(--color-text)] text-sm">{t.assignee}</span>
      </div>
      </TableCell>
      <TableCell>
      <Chip size="sm" variant="flat" className={`${t.status==='Blocked'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]': t.status==='In Progress'?'bg-[var(--color-primary)]/20 text-[var(--color-primary)]':'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'} rounded-xl`}>{t.status}</Chip>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{t.due}</TableCell>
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
