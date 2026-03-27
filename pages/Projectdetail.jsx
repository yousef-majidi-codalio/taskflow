import { useParams } from "react-router-dom";
import { Avatar, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Progress, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs, Textarea } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Projectdetail() {
    const [tab, setTab] = useState('overview');
    const [taskSort, setTaskSort] = useState('status');
    const projectTasks = useMemo(()=>[
      {id:1, title:'Implement webhook', assignee:'Alex', avatar:'https://i.pravatar.cc/80?img=81', status:'In Progress', due:'Mon'},
      {id:2, title:'QA scenarios', assignee:'Mia', avatar:'https://i.pravatar.cc/80?img=82', status:'In Review', due:'Tue'},
      {id:3, title:'DB migration', assignee:'Leo', avatar:'https://i.pravatar.cc/80?img=83', status:'Done', due:'Fri'},
    ],[]);
    const sortedProjectTasks = useMemo(()=>{
      if (taskSort==='assignee') return [...projectTasks].sort((a,b)=>a.assignee.localeCompare(b.assignee));
      const order = { 'In Review':0, 'In Progress':1, 'Done':2 };
      return [...projectTasks].sort((a,b)=> order[a.status]-order[b.status]);
    },[projectTasks, taskSort]);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([
      {id:1, user:'Alex', time:'1h ago', text:'Let\'s align the API versioning.', avatar:'https://i.pravatar.cc/80?img=81'},
      {id:2, user:'Mia', time:'20m ago', text:'Design is updated in Figma.', avatar:'https://i.pravatar.cc/80?img=82'},
    ]);
    function addComment(){
      if (!comment.trim()) return;
      setComments(prev=>[{id:Date.now(), user:'You', time:'Just now', text:comment, avatar:'https://i.pravatar.cc/80?img=5'}, ...prev]);
      setComment("");
    }
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Projects</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Project detail</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between flex-wrap gap-4">
      <div className="flex items-center gap-3">
      <Avatar src="https://i.pravatar.cc/80?img=71" className="w-8 h-8" />
      <div>
      <p className="text-[var(--color-text)] font-semibold">Payments v2</p>
      <p className="text-[var(--color-text)]/60 text-xs">ID: #P-2845</p>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Active</Chip>
      <Progress value={64} className="w-40" classNames={{indicator:"bg-[var(--color-primary)]", track:"bg-[var(--color-border)]"}} aria-label="Project progress" />
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Edit</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Add member</Button>
      </div>
      </CardHeader>
      </Card>

      <Tabs selectedKey={tab} onSelectionChange={setTab} classNames={{
      tabList:"bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-1",
      cursor:"bg-[var(--color-primary)]/20 rounded-lg",
      tab:"rounded-lg text-[var(--color-text)]",
      tabContent:"group-data-[selected=true]:text-[var(--color-text)]"
      }}>
      <Tab key="overview" title="Overview">
      <div className="p-4"><p className="text-[var(--color-text)] text-sm">High-level metrics and health.</p></div>
      </Tab>
      <Tab key="tasks" title="Tasks">
      <div className="p-4"><p className="text-[var(--color-text)] text-sm">Task list and assignments.</p></div>
      </Tab>
      <Tab key="files" title="Files">
      <div className="p-4"><p className="text-[var(--color-text)] text-sm">Shared files and assets.</p></div>
      </Tab>
      </Tabs>
      </section>
  <section className="rounded-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Tasks table */}
      <Card className="lg:col-span-2 rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Tasks</p>
      <div className="flex items-center gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl text-[var(--color-text)] border-[var(--color-border)]" onPress={()=>setTaskSort(taskSort==='status'?'assignee':'status')}>Sort: {taskSort}</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">New task</Button>
      </div>
      </CardHeader>
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Project tasks" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ASSIGNEE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DUE</TableColumn>
      </TableHeader>
      <TableBody>
      {sortedProjectTasks.map((t)=> (
      <TableRow key={t.id} className="hover:bg-[var(--color-surface)]/40">
      <TableCell className="text-[var(--color-text)]">{t.title}</TableCell>
      <TableCell>
      <div className="flex items-center gap-2">
      <Avatar src={t.avatar} className="w-6 h-6" />
      <span className="text-[var(--color-text)] text-sm">{t.assignee}</span>
      </div>
      </TableCell>
      <TableCell>
      <Chip size="sm" variant="flat" className={`${t.status==='In Review'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]': t.status==='In Progress'?'bg-[var(--color-primary)]/20 text-[var(--color-primary)]':'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'} rounded-xl`}>{t.status}</Chip>
      </TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{t.due}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>

      {/* Side column */}
      <div className="space-y-6">
      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Mini report</p></CardHeader>
      <CardBody className="p-4 space-y-3">
      {[{label:'Tasks completed', pct:64},{label:'On track', pct:78},{label:'Blocked', pct:12}].map((m,i)=> (
      <div key={i}>
      <div className="flex items-center justify-between mb-1">
      <span className="text-[var(--color-text)] text-sm">{m.label}</span>
      <span className="text-[var(--color-text)] text-sm">{m.pct}%</span>
      </div>
      <Progress value={m.pct} classNames={{indicator:'bg-[var(--color-primary)]', track:'bg-[var(--color-border)]'}} aria-label={m.label} />
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Comments</p>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={addComment}>Add</Button>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      <Textarea label="Write a comment" value={comment} onValueChange={setComment} classNames={{
      inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl',
      label:'text-[var(--color-text)]',
      input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'
      }} />
      <div className="space-y-3">
      {comments.map((c)=> (
      <div key={c.id} className="flex items-start gap-3">
      <Avatar src={c.avatar} className="w-7 h-7" />
      <div>
      <p className="text-[var(--color-text)] text-sm"><span className="font-semibold text-[var(--color-text)]">{c.user}</span> <span className="text-[var(--color-text)]/60">• {c.time}</span></p>
      <p className="text-[var(--color-text)] text-sm">{c.text}</p>
      </div>
      </div>
      ))}
      </div>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>

      </div>
    </div>
  );
}
