import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactSchema, type ContactFormData } from "@/types";
import { sendEmail } from "@/utils";
import { profile, socials } from "@/content/portfolio";

export function Contact() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      time: new Date(),
    },
  });

  async function onSubmit(values: z.infer<typeof contactSchema>) {
    setIsLoading(true);
    const result = await sendEmail(values);
    if (result) {
      toast.success("Email sent — I'll respond as soon as I can.", {
        description: "Thanks for reaching out.",
      });
      form.reset();
    } else {
      toast.error("Something went wrong while sending the email.", {
        description: "Please try again, or email me directly.",
      });
    }
    setIsLoading(false);
  }

  return (
    <section
      id="contact"
      className="container-page scroll-mt-24 py-20 md:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Contact"
            title="Have a project in mind?"
            description="Tell me what you are building and where the process breaks down. I usually reply within a day."
          />

          <Reveal delay={0.08}>
            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/50 p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_16px_40px_-24px_var(--primary)]">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group -mx-2 flex items-baseline justify-between gap-4 rounded-lg px-2 py-1 transition-colors hover:bg-secondary/60"
                >
                  <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase transition-colors group-hover:text-foreground">
                    {social.label}
                  </span>
                  <span className="relative text-sm font-medium transition-colors group-hover:text-primary after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 group-hover:after:scale-x-100">
                    {social.value}
                  </span>
                </a>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
                <span className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Based in
                </span>
                <span className="text-sm font-medium">{profile.location}</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" delay={0.1}>
          <Form {...form}>
            <form
              id="contactForm"
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-5 rounded-3xl border border-border bg-card/50 p-6 transition-[border-color,box-shadow] duration-300 focus-within:border-primary/30 focus-within:shadow-[0_20px_50px_-30px_var(--primary)] md:p-8"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          autoComplete="name"
                          className="h-11 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@company.com"
                          autoComplete="email"
                          className="h-11 rounded-xl"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What are you building?"
                        className="min-h-32 resize-y rounded-xl"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="group rounded-full transition-transform hover:-translate-y-0.5"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" aria-hidden />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                      Send message
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground">
                  This form sends directly to my inbox — no third-party
                  tracking.
                </p>
              </div>
            </form>
          </Form>
        </Reveal>
      </div>
    </section>
  );
}
