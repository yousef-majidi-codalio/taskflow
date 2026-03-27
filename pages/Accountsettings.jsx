import { Button, Card, CardBody, CardHeader, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Accountsettings() {
    const [pwd, setPwd] = useState('');
    const [tfa, setTfa] = useState(false);
    const [nEmail, setNEmail] = useState(true);
    const [nPush, setNPush] = useState(false);
    const [danger, setDanger] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Security</p></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Input label="New password" type="password" value={pwd} onValueChange={setPwd} classNames={{inputWrapper:'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label:'text-[var(--color-text)]', input:'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Switch isSelected={tfa} onValueChange={setTfa}>Enable 2FA</Switch>
      <div className="pt-2 flex gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=> setPwd("")}>Update password</Button>
      <Button variant="bordered" color="danger" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=> setDanger(true)}>Delete account</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Notifications</p></CardHeader>
      <CardBody className="p-4 space-y-3">
      <div className="flex items-center justify-between"><span className="text-[var(--color-text)] text-sm">Email</span><Switch isSelected={nEmail} onValueChange={setNEmail} /></div>
      <div className="flex items-center justify-between"><span className="text-[var(--color-text)] text-sm">Push</span><Switch isSelected={nPush} onValueChange={setNPush} /></div>
      <div className="pt-2"><Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save</Button></div>
      </CardBody>
      </Card>
      </div>

      <Modal isOpen={danger} onClose={()=> setDanger(false)} classNames={{base:'bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl', backdrop:'bg-[var(--color-background)]/50'}}>
      <ModalContent>
      <ModalHeader>Confirm deletion</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">This action is irreversible. Are you sure you want to delete your account?</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=> setDanger(false)}>Cancel</Button>
      <Button color="danger" className="rounded-xl text-[var(--color-text)]" onPress={()=> setDanger(false)}>Delete</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}
