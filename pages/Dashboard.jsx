import { Avatar, Badge, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Dashboard() {
    const [sortKey, setSortKey] = useState('due');
    const tasks = useMemo(()=>([
      {id:1, title:'Design sprint planning', owner:'Mia', avatar:'https://i.pravatar.cc/80?img=21', status:'In Progress', due:'Today'},
      {id:2, title:'API integration', owner:'Leo', avatar:'https://i.pravatar.cc/80?img=22', status:'Blocked', due:'Tomorrow'},
      {id:3, title:'Write test cases', owner:'Kai', avatar:'https://i.pravatar.cc/80?img=23', status:'Done', due:'Fri'},
      {id:4, title:'Marketing assets', owner:'Ana', avatar:'https://i.pravatar.cc/80?img=24', status:'In Progress', due:'Mon'},
      {id:5, title:'Bug triage', owner:'Noah', avatar:'https://i.pravatar.cc/80?img=25', status:'In Progress', due:'Wed'},
    ]),[]);
    const sortedTasks = useMemo(()=>{
      return [...tasks].sort((a,b)=> {
        if (sortKey==='due') return a.due.localeCompare(b.due);
        const p = { 'Blocked':0, 'In Progress':1, 'Done':2 };
        return p[a.status]-p[b.status];
      });
    },[tasks, sortKey]);
    const activity = [
      {id:1, user:'Alex', action:'moved "API integration" to In Progress', time:'2m ago', avatar:'https://i.pravatar.cc/80?img=31'},
      {id:2, user:'Mia', action:'commented on "Design sprint planning"', time:'10m ago', avatar:'https://i.pravatar.cc/80?img=32'},
      {id:3, user:'Leo', action:'closed task "Write test cases"', time:'1h ago', avatar:'https://i.pravatar.cc/80?img=33'},
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6">
          <section className="rounded-2xl">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Home</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Dashboard</BreadcrumbItem>
      </Breadcrumbs>
      </section>
  <section className="rounded-2xl">
      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{label:"Active projects", value:12, pct:70, tone:"primary"},{label:"Tasks due today", value:8, pct:45, tone:"accent"},{label:"On-time delivery", value:"92%", pct:92, tone:"secondary"}].map((s, i)=> (
      <Card key={i} className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-sm font-medium text-[var(--color-text)]">{s.label}</p>
      <Badge variant="flat" className={`rounded-xl ${s.tone==='primary'?'bg-[var(--color-primary)]/20 text-[var(--color-primary)]': s.tone==='accent'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]':'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'}`}>Live</Badge>
      </CardHeader>
      <CardBody className="p-4 pt-0 space-y-3">
      <p className="text-2xl font-semibold text-[var(--color-text)]">{s.value}</p>
      <Progress value={s.pct} className="max-w-full" classNames={{indicator:"bg-[var(--color-primary)]", track:"bg-[var(--color-border)]"}} aria-label={`${s.label} progress`} />
      </CardBody>
      </Card>
      ))}
      </div>

      {/* Tasks + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)] lg:col-span-2">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">My tasks</p>
      <div className="flex items-center gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl text-[var(--color-text)] border-[var(--color-border)]" onPress={()=>setSortKey(sortKey==='due'?'priority':'due')}>Sort: {sortKey==='due'?'Due date':'Priority'}</Button>
      </div>
      </CardHeader>
      <CardBody className="p-0">
      <Table removeWrapper aria-label="My tasks table" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TASK</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ASSIGNEE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DUE</TableColumn>
      </TableHeader>
      <TableBody>
      {sortedTasks.map((t)=> (
      <TableRow key={t.id} className="hover:bg-[var(--color-surface)]/40">
      <TableCell className="text-[var(--color-text)]">{t.title}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Avatar src={t.avatar} className="w-6 h-6" />
      <span className="text-[var(--color-text)] text-sm">{t.owner}</span>
      </div>
      </TableCell>
      <TableCell>
      <Chip size="sm" variant="flat" className={`${t.status==='In Progress'?'bg-[var(--color-primary)]/20 text-[var(--color-primary)]': t.status==='Blocked'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]':'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'} rounded-xl`}>{t.status}</Chip>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{t.due}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Recent activity</p>
      <Button size="sm" variant="light" className="rounded-xl text-[var(--color-primary)]">View all</Button>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      {activity.map((a)=> (
      <div key={a.id} className="flex items-start gap-3">
      <Avatar src={a.avatar} className="w-7 h-7" />
      <div>
      <p className="text-[var(--color-text)] text-sm"><span className="font-semibold text-[var(--color-text)]">{a.user}</span> {a.action}</p>
      <p className="text-[var(--color-text)]/60 text-xs">{a.time}</p>
      </div>
      </div>
      ))}
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
