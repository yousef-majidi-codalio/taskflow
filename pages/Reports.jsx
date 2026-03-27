import { Badge, BreadcrumbItem, Breadcrumbs, Button, Card, CardBody, CardHeader, Progress } from "@heroui/react";
import React from "react";

export default function Reports() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="rounded-2xl">
      <Breadcrumbs className="text-[var(--color-text)]">
      <BreadcrumbItem className="text-[var(--color-text)]">Reports</BreadcrumbItem>
      <BreadcrumbItem className="text-[var(--color-text)]">Overview</BreadcrumbItem>
      </Breadcrumbs>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{label:'Velocity', pct:76},{label:'On-time', pct:92},{label:'Bug rate', pct:12}].map((k,i)=> (
      <Card key={i} className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">{k.label}</p>
      <Badge variant="flat" className="rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)]">{k.pct}%</Badge>
      </CardHeader>
      <CardBody className="p-4 pt-0">
      <Progress value={k.pct} classNames={{indicator:'bg-[var(--color-primary)]', track:'bg-[var(--color-border)]'}} aria-label={k.label} />
      </CardBody>
      </Card>
      ))}
      </div>

      <Card className="rounded-2xl bg-[var(--color-background)] border border-[var(--color-border)]">
      <CardHeader className="p-4"><p className="text-[var(--color-text)] font-semibold">Shortcuts</p></CardHeader>
      <CardBody className="p-4 flex flex-wrap gap-3">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Project reports</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Team performance</Button>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
