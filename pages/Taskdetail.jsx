import { useParams } from "react-router-dom";
import { Avatar, Badge, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, DatePicker, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Textarea } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Taskdetail() {
    const [status, setStatus] = useState('Blocked');
    const [assignee, setAssignee] = useState('alex');
    const [priority, setPriority] = useState('med');
    const [desc, setDesc] = useState('Investigate redirect loop when logging in from mobile.');
    const [comment, setComment] = useState('');
    const [comments, setComments] = useState([
      {id:1, user:'Alex', time:'1h ago', text:'Reproduced on iOS 17.', avatar:'https://i.pravatar.cc/80?img=81'},
      {id:2, user:'Mia', time:'10m ago', text:'Likely cookie issue.', avatar:'https://i.pravatar.cc/80?img=82'},
    ]);
    function addComment(){ if(!comment.trim()) return; setComments(p=>[{id:Date.now(), user:'You', time:'Just now', text:comment, avatar:'https://i.pravatar.cc/80?img=5'}, ...p]); setComment(''); }
    const activity = useMemo(()=>[
      {id:1, time:'2m ago', event:'Status changed to In Progress'},
      {id:2, time:'1h ago', event:'Commented by Mia'},
      {id:3, time:'3h ago', event:'Task created'},
    ],[]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Tasks</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Task detail</BreadcrumbItem>
      </Breadcrumbs>

      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between flex-wrap gap-3">
      <div>
      <p className="text-[var(--color-text)] font-semibold">Fix login redirects</p>
      <p className="text-[var(--color-text)]/60 text-xs">ID: #T-9801</p>
      </div>
      <div className="flex items-center gap-2">
      <Badge variant="flat" className={`rounded-xl ${status==='In Progress'?'bg-[var(--color-primary)]/20 text-[var(--color-primary)]': status==='Blocked'?'bg-[var(--color-accent)]/20 text-[var(--color-accent)]':'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]'}`}>{status}</Badge>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=> setStatus('In Progress')}>Start</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=> setStatus('Done')}>Mark done</Button>
      </div>
      </CardHeader>
      </Card>
      </section>
  <section className="rounded-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="space-y-6 lg:col-span-2">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Properties</p></CardHeader>
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <Select label="Assignee" selectedKeys={assignee ? [assignee] : []} onSelectionChange={(k)=> setAssignee(Array.from(k)[0] || '')} classNames={{trigger:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]'}}>
      <SelectItem key="alex">Alex</SelectItem>
      <SelectItem key="mia">Mia</SelectItem>
      <SelectItem key="leo">Leo</SelectItem>
      </Select>
      <Select label="Priority" selectedKeys={priority ? [priority] : []} onSelectionChange={(k)=> setPriority(Array.from(k)[0] || '')} classNames={{trigger:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]'}}>
      <SelectItem key="low">Low</SelectItem>
      <SelectItem key="med">Medium</SelectItem>
      <SelectItem key="high">High</SelectItem>
      </Select>
      <DatePicker label="Due date" classNames={{inputWrapper:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)]'}} />
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Description</p>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>{/* save */}}>Save</Button>
      </CardHeader>
      <CardBody className="p-4">
      <Textarea label="Details" value={desc} onValueChange={setDesc} classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} minRows={4} />
      </CardBody>
      </Card>
      </div>

      <div className="space-y-6">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Comments</p>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={addComment}>Add</Button>
      </CardHeader>
      <CardBody className="p-4 space-y-3">
      <Textarea label="Write a comment" value={comment} onValueChange={setComment} classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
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

      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Activity</p></CardHeader>
      <CardBody className="p-0">
      <Table removeWrapper aria-label="Activity timeline" className="bg-transparent">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TIME</TableColumn>
      <TableColumn className="text-[var(--color-text)]">EVENT</TableColumn>
      </TableHeader>
      <TableBody>
      {activity.map((a)=> (
      <TableRow key={a.id}>
      <TableCell className="text-[var(--color-text)] text-sm">{a.time}</TableCell>
      <TableCell className="text-[var(--color-text)] text-sm">{a.event}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>

      </div>
    </div>
  );
}
