import { Avatar, Button, Card, CardBody, CardHeader, Input, Select, SelectItem, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Profilesettings() {
    const [avatar, setAvatar] = useState('https://i.pravatar.cc/100?img=5');
    const [name, setName] = useState('Alex Chen');
    const [email, setEmail] = useState('alex@example.com');
    const [role, setRole] = useState('owner');
    const [bio, setBio] = useState('I lead product at TaskFlow.');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">Profile</p>
      <div className="flex items-center gap-3">
      <Avatar src={avatar} className="w-10 h-10" />
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=> setAvatar(`https://i.pravatar.cc/100?img=${Math.floor(Math.random()*70)+1}`)}>Change avatar</Button>
      </div>
      </CardHeader>
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="Full name" value={name} onValueChange={setName} classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Input label="Email" value={email} onValueChange={setEmail} classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Select label="Role" selectedKeys={role ? [role] : []} onSelectionChange={(k)=> setRole(Array.from(k)[0] || '')} className="md:col-span-2" classNames={{trigger:'h-12 bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', popoverContent:'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label:'text-[var(--color-text)]'}}>
      <SelectItem key="owner">Owner</SelectItem>
      <SelectItem key="contributor">Contributor</SelectItem>
      <SelectItem key="reviewer">Reviewer</SelectItem>
      </Select>
      <Textarea label="Bio" value={bio} onValueChange={setBio} className="md:col-span-2" classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} minRows={3} />
      <div className="md:col-span-2 pt-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save profile</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
