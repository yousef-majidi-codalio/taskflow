import { Avatar, Badge, Button, Card, CardBody, CardHeader, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Team() {
    const [open, setOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('viewer');
    function submitInvite(){ if(!email) return; setOpen(false); setEmail(''); }
    const members = useMemo(()=>[
      {id:1, name:'Alex Chen', role:'Owner', active:true, avatar:'https://i.pravatar.cc/80?img=101'},
      {id:2, name:'Mia Park', role:'Contributor', active:true, avatar:'https://i.pravatar.cc/80?img=102'},
      {id:3, name:'Leo Diaz', role:'Reviewer', active:false, avatar:'https://i.pravatar.cc/80?img=103'},
      {id:4, name:'Ana Gomes', role:'Contributor', active:true, avatar:'https://i.pravatar.cc/80?img=104'},
      {id:5, name:'Noah Patel', role:'Contributor', active:true, avatar:'https://i.pravatar.cc/80?img=105'},
      {id:6, name:'Zoe Rivera', role:'Reviewer', active:true, avatar:'https://i.pravatar.cc/80?img=106'},
    ],[]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Team</p>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=> setOpen(true)}>Invite member</Button>
      </CardHeader>
      </Card>

      <Modal isOpen={open} onClose={()=> setOpen(false)} classNames={{base:'bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl', backdrop:'bg-[var(--color-background)]/50'}}>
      <ModalContent>
      <ModalHeader>Invite member</ModalHeader>
      <ModalBody>
      <Input label="Email" value={email} onValueChange={setEmail} classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Select label="Role" selectedKeys={role ? [role] : []} onSelectionChange={(k)=> setRole(Array.from(k)[0] || '')} classNames={{trigger:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]'}}>
      <SelectItem key="viewer">Viewer</SelectItem>
      <SelectItem key="contributor">Contributor</SelectItem>
      <SelectItem key="owner">Owner</SelectItem>
      </Select>
      </ModalBody>
      <ModalFooter>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=> setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={submitInvite}>Send invite</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
  <section className="rounded-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {members.map((m)=> (
      <Card key={m.id} className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)] hover:shadow-primary transition-shadow">
      <CardBody className="p-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
      <Avatar src={m.avatar} className="w-10 h-10" />
      <div>
      <p className="text-[var(--color-text)] font-semibold">{m.name}</p>
      <p className="text-[var(--color-text)]/60 text-xs">{m.role}</p>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Badge variant="flat" className={`rounded-xl ${m.active?'bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]':'bg-[var(--color-accent)]/20 text-[var(--color-accent)]'}`}>{m.active?'Active':'Invited'}</Badge>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
