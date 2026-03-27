import { Avatar, Badge, Button, Card, CardBody, CardHeader, Chip, Image } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col gap-12">
          <section className="relative rounded-2xl overflow-hidden">
      <div className="absolute inset-0 bg-[var(--color-background)]"></div>
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center px-6 py-14 md:py-20 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/15 to-[var(--color-accent)]/10">
      <div className="space-y-6">
      <Badge color="success" variant="flat" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)] w-fit">New: Faster boards</Badge>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Work smarter with TaskFlow</h1>
      <p className="text-[var(--color-text)]/80 text-base md:text-lg max-w-prose">Plan, track, and deliver projects with clarity. Powerful views, real-time collaboration, and insights your team will love.</p>
      <div className="flex flex-col sm:flex-row gap-4 pt-2">
      <Link to="/dashboard">
      <Button size="md" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-8 py-2 shadow-primary hover:opacity-95 transition-all">Get started</Button>
      </Link>
      <Link to="/projects">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-border)] text-[var(--color-text)] px-8 py-2 hover:bg-[var(--color-surface)]/40 transition-all">Browse projects</Button>
      </Link>
      </div>
      </div>

      <Card className="hidden lg:block rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)] shadow-primary">
      <CardHeader className="p-4">
      <p className="text-sm font-semibold text-[var(--color-text)]">Teams using TaskFlow</p>
      </CardHeader>
      <CardBody className="p-4">
      <div className="grid grid-cols-3 gap-3">
      {["https://pixabay.com/get/g253a8b7f4eff3b7a153824bba5014409686fe14707d0c24e75413923886a308735a7052bddb733a6d410c7b895890f79_640.jpg","https://pixabay.com/get/g18927a2029dd52d25d6b3608a1d52c8fac0886021f2cfe6980ed30a10830aede99c12ac17820ec1155cceea8867babdb0512e77b0cb60627e9d614a3f25fa333_640.jpg","https://pixabay.com/get/g3d6dce121406dcb497768f0ad1a9b0c531edaf9ff4bc016251505c1577715a3c34bfbcc7d4a65d61998a136c3918e64cea3d4bf653bffd1e07bdbb7feca5e691_640.jpg","https://pixabay.com/get/g2b9f731eecbceae35c84448409f0164e9e5c92bc1ad44ec3d134dd580729923d1e0728292f02ae830720118eafbc748975058acd6cd5da3255e3b285ca7b5075_640.jpg","https://pixabay.com/get/g3b44d1f3d0f5aead993162f5c226dbf9c2a1f7de457f1340f6b90ed5739d60d94bd5abdb0d1d751e2cbbeac4df7e3454d39c76b828ca54fd1afe17b1bb7c4dc3_640.jpg","https://pixabay.com/get/g7465760f09ac315d334b3bfc002b24cef0de6ba2f3d0b9f426d49bcacb5c66fdb4eae9856f74bffe15c70dce797dbdbe9ffb12b9b547e93b5cbed4e83fc9d21b_640.jpg"].map((src, i) => (
      <Image key={i} src={src} alt={`workspace ${i}`} removeWrapper className="w-full h-24 object-cover rounded-xl" />
      ))}
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{title:"Plan with clarity",desc:"Visual boards, timelines, and calendars keep everyone aligned."},{title:"Automate busywork",desc:"Automations and templates accelerate repetitive workflows."},{title:"Ship with confidence",desc:"Insights and reports help you remove bottlenecks fast."}].map((f,idx)=> (
      <Card key={idx} className="rounded-2xl bg-[var(--color-surface)]/60 border border-[var(--color-border)] hover:shadow-primary transition-shadow">
      <CardHeader className="p-4 flex items-center justify-between">
      <p className="text-[var(--color-text)] font-semibold">{f.title}</p>
      <div className="rounded-xl px-2 py-1 bg-[var(--color-primary)]/15">
      <span className="text-xs text-[var(--color-primary)]">Feature</span>
      </div>
      </CardHeader>
      <CardBody className="p-4 pt-0">
      <p className="text-[var(--color-text)]/80 text-sm">{f.desc}</p>
      </CardBody>
      </Card>
      ))}
      </div>

      <div className="mt-10 rounded-2xl p-6 bg-[var(--color-background)] border border-[var(--color-border)]">
      <div className="flex flex-wrap items-center gap-4">
      <span className="text-sm font-medium text-[var(--color-text)] mr-2">Trusted by teams</span>
      {["https://i.pravatar.cc/80?img=11","https://i.pravatar.cc/80?img=12","https://i.pravatar.cc/80?img=13","https://i.pravatar.cc/80?img=14","https://i.pravatar.cc/80?img=15"].map((src,i)=> (
      <Avatar key={i} src={src} className="w-9 h-9" radius="lg" />
      ))}
      <Chip variant="flat" className="rounded-xl bg-[var(--color-accent)]/20 text-[var(--color-accent)]">4.9/5 rating</Chip>
      </div>
      </div>
      </section>
  <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30">
      <CardBody className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-[var(--color-text)] text-lg font-semibold">Ready to boost your team's flow?</p>
      <div className="flex items-center gap-3">
      <Link to="/dashboard">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Start free</Button>
      </Link>
      <Link to="/reports">
      <Button variant="bordered" className="rounded-full border-[var(--color-border)] text-[var(--color-text)] px-6">See reports</Button>
      </Link>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
