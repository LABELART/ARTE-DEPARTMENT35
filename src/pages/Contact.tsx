import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import BackButton from "@/components/BackButton";
import SocialIcons from "@/components/SocialIcons";
import SectionBackground from "@/components/SectionBackground";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent. We'll be in touch.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };
  return <Layout>
      <SEOHead title="Contact — ARTE DEPARTMENT" description="Get in touch with Arte Department. General inquiries, press, partnerships and demo submissions." path="/contact" image="https://artedepatmentlabel.lovable.app/og/og-contact.jpg" />
      {/* Back Button */}
      <div className="fixed top-24 left-6 lg:left-12 z-40">
        <BackButton className="text-xl" />
      </div>

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 lg:px-12 overflow-hidden">
        
        <div className="container mx-auto text-secondary-foreground">
          <p className="text-label text-muted-foreground mb-6 reveal text-sm">Contact</p>
          <h1 className="text-display max-w-4xl reveal-delayed">
            Get in touch
          </h1>
        </div>
      </section>

      {/* Contact Content */}
      <section className="relative py-16 px-6 lg:px-12 border-t border-border my-0 overflow-hidden">
        
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div className="space-y-12">
              <div>
                <p className="text-label text-muted-foreground mb-4 text-base">General</p>
                <a href="mailto:hello@artedepartment.com" className="text-title hover:opacity-60 transition-opacity duration-300">
                  contact.units@proton.me
                </a>
              </div>

              <div className="space-y-4">
                <p className="text-label mb-2 text-[#30f855] text-xl">Technical Curation & Submissions</p>
                <p className="text-body text-muted-foreground">
                  Our AI-assisted gateway (Vamo Fy) ensures a rigorous selection process. We are looking for high-potential architecture, not just tracks. If your sound aligns with our technical standards, start the process below.
                </p>
                <button
                onClick={() => {
                  const chatBtn = document.querySelector('[data-vamoify-trigger]') as HTMLElement;
                  if (chatBtn) chatBtn.click();
                }}
                className="inline-flex items-center gap-2 text-label group hover:text-signal transition-colors mt-2">

                  <span>Open Vamo Fy</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-300"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                </button>
              </div>

              <div>
                <p className="text-label text-muted-foreground mb-4 text-base">Press</p>
                <a href="mailto:press@artedepartment.com" className="text-title hover:opacity-60 transition-opacity duration-300">
                  
suport.units@protonmail.com
                </a>
              </div>

              <div className="pt-8 border-t border-border">
                
                
              </div>
            </div>

            {/* Form */}
            <div>
              <p className="text-label text-muted-foreground mb-8">Send a message</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input placeholder="Name" value={formData.name} onChange={(e) => setFormData({
                    ...formData,
                    name: e.target.value
                  })} required className="bg-transparent border-border focus:border-foreground rounded-none h-12 px-4 text-body placeholder:text-muted-foreground" />
                  </div>
                  <div>
                    <Input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({
                    ...formData,
                    email: e.target.value
                  })} required className="bg-transparent border-border focus:border-foreground rounded-none h-12 px-4 text-body placeholder:text-muted-foreground" />
                  </div>
                </div>

                <Input placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({
                ...formData,
                subject: e.target.value
              })} required className="bg-transparent border-border focus:border-foreground rounded-none h-12 px-4 text-body placeholder:text-muted-foreground" />

                <Textarea placeholder="Message" value={formData.message} onChange={(e) => setFormData({
                ...formData,
                message: e.target.value
              })} required rows={6} className="bg-transparent border-border focus:border-foreground rounded-none px-4 py-3 text-body placeholder:text-muted-foreground resize-none" />

                <Button type="submit" className="w-full h-12 rounded-none text-label tracking-widest bg-[#020203] text-primary">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};
export default Contact;