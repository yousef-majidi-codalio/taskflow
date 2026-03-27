import { BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Switch, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [tab, setTab] = useState('general');
    const [email, setEmail] = useState(true);
    const [tips, setTips] = useState(false);
    const [digest, setDigest] = useState(true);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Settings</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Application</BreadcrumbItem>
      </Breadcrumbs>

      <Tabs selectedKey={tab} onSelectionChange={setTab} classNames={{
      tabList:"bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl p-1",
      cursor:"bg-[var(--color-primary)]/20 rounded-lg",
      tab:"rounded-lg text-[var(--color-text)]",
      tabContent:"group-data-[selected=true]:text-[var(--color-text)]"
      }}>
      <Tab key="general" title="General" />
      <Tab key="notifications" title="Notifications" />
      <Tab key="privacy" title="Privacy" />
      </Tabs>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Quick toggles</p></CardHeader>
      <CardBody className="p-4 space-y-4">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Email updates</span>
      <Switch isSelected={email} onValueChange={setEmail} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Product tips</span>
      <Switch isSelected={tips} onValueChange={setTips} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Weekly digest</span>
      <Switch isSelected={digest} onValueChange={setDigest} />
      </div>
      <div className="pt-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
