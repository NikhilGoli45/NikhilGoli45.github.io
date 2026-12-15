import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import emailjs from 'emailjs-com';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { SectionShell, monoLabel } from "@/components/SectionShell";
import { cn } from "@/lib/utils";
import { useGSAPReveal } from "@/hooks/useGSAPReveal";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

const links = [
  { label: "Email", href: "mailto:ngoli@umich.edu", text: "ngoli@umich.edu" },
  { label: "GitHub", href: "https://github.com/NikhilGoli45", text: "github.com/NikhilGoli45", external: true },
  { label: "LinkedIn", href: "https://linkedin.com/in/nikhilgoli", text: "linkedin.com/in/nikhilgoli", external: true },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useGSAPReveal(0.1) as React.RefObject<HTMLElement>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      await emailjs.send(
        'service_zo3e1mr',
        'template_ki8nbwt',
        { from_name: data.name, from_email: data.email, message: data.message },
        'Scx0rC0RbiIBtDwxw'
      );
      toast({ title: "Message sent.", description: "I'll get back to you soon." });
      form.reset();
    } catch {
      toast({ title: "Error", description: "Failed to send. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "h-auto rounded-none border-0 border-b border-[#2a2d36] bg-transparent px-0 py-2.5 text-base shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-highlight transition-colors";
  const fieldLabel = monoLabel;

  return (
    <SectionShell ref={sectionRef} id="contact" label="06 Contact" className="pb-24 md:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
        <div className="gsap-reveal">
          <h2 className="font-serif text-[3.5rem] md:text-[4.5rem] font-normal leading-none text-foreground">
            Let's <span className="italic">talk.</span>
          </h2>
          <div className="mt-8 flex flex-col gap-3.5">
            {links.map((link) => (
              <p key={link.label} className="flex flex-wrap items-baseline gap-x-4">
                <span className={cn(monoLabel, "w-[5.5rem] shrink-0")}>{link.label}</span>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link-grow font-sans text-base text-foreground"
                >
                  {link.text}
                </a>
              </p>
            ))}
          </div>
        </div>

        <div className="gsap-reveal">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className={fieldLabel}>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" className={fieldClass} {...field} />
                    </FormControl>
                    <FormMessage className="font-mono text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className={fieldLabel}>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="you@example.com" className={fieldClass} {...field} />
                    </FormControl>
                    <FormMessage className="font-mono text-xs" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className={fieldLabel}>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What's on your mind?"
                        rows={4}
                        className={cn(fieldClass, "min-h-0 resize-y")}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="font-mono text-xs" />
                  </FormItem>
                )}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="self-start min-h-[44px] rounded-full border border-foreground px-6 font-sans text-[0.9375rem] text-foreground hover:bg-foreground hover:text-background transition-colors disabled:opacity-40"
              >
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
            </form>
          </Form>
        </div>
      </div>
    </SectionShell>
  );
};

export default ContactSection;
