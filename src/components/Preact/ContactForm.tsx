import { useEffect, useState, useRef } from 'preact/hooks'
import emailjs from "@emailjs/browser"
import SpecularButton from "./SpecularButton"

type StatusType = {
    status: boolean,
    message: string
}

const ContactForm = () => {
    const [mailStatus, setMailStatus] = useState<StatusType>({ status: false, message: "" })
    const [isLoading, setisLoading] = useState<boolean>(false)

    const NameRef = useRef<HTMLInputElement>(null)
    const EmailRef = useRef<HTMLInputElement>(null)
    const MessageRef = useRef<HTMLTextAreaElement>(null)
    const statusTimerRef = useRef<number | null>(null)

    useEffect(() => {
        return () => {
            if (statusTimerRef.current !== null) {
                window.clearTimeout(statusTimerRef.current)
            }
        }
    }, [])

    const HandleFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();

        if (!NameRef.current || !EmailRef.current || !MessageRef.current) return

        const name = NameRef.current.value;
        const email = EmailRef.current.value;
        const message = MessageRef.current.value;

        const templateParams = {
            from_name: name,
            from_email: email,
            message: message,
        }

        try {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailRegex.test(email)) {
                throw new Error('Please enter a valid email address')
            }

            const serviceId = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID;
            const templateId = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID;
            const publicKey = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY;

            if (!serviceId || !templateId || !publicKey) {
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                window.location.href = `mailto:puneethyerninti@gmail.com?subject=${subject}&body=${body}`;
                setMailStatus({ status: true, message: "Opening your email client to send the message." });
                return;
            }

            setisLoading(true)
            const mailRes = await emailjs.send(
                serviceId,
                templateId,
                templateParams,
                publicKey
            );

            if (mailRes.status !== 200) {
                throw new Error("Message could not be sent. Please try again.")
            }

            setMailStatus({ status: true, message: "Thank you, your message has been sent." })

            NameRef.current.value = ""
            EmailRef.current.value = ""
            MessageRef.current.value = ""
        } catch (error: any) {
            setMailStatus({ status: false, message: error.message || "Failed to send message" })
        } finally {
            setisLoading(false)
            if (statusTimerRef.current !== null) {
                window.clearTimeout(statusTimerRef.current)
            }
            statusTimerRef.current = window.setTimeout(() => {
                setMailStatus({ status: false, message: "" })
                statusTimerRef.current = null
            }, 5000);
        }
    }

    return (
        <form onSubmit={HandleFormSubmit} class="flex w-full flex-col gap-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div class="flex flex-col gap-1">
                    <label
                        htmlFor="name"
                        class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                    >
                        01 / Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your name"
                        class="editorial-input"
                        autoComplete='name'
                        required
                        ref={NameRef}
                    />
                </div>

                <div class="flex flex-col gap-1">
                    <label
                        htmlFor="email"
                        class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                    >
                        02 / Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="you@domain.com"
                        class="editorial-input"
                        autoComplete='email'
                        required
                        ref={EmailRef}
                    />
                </div>
            </div>

            <div class="flex flex-col gap-1">
                <label
                    htmlFor="message"
                    class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                >
                    03 / Message
                </label>
                <textarea
                    rows={4}
                    id="message"
                    name="message"
                    placeholder="Tell me about the role, project, or collaboration..."
                    class="editorial-input resize-none"
                    required
                    ref={MessageRef}
                />
            </div>

            <div class="pt-2 flex flex-wrap items-center gap-5">
                <SpecularButton
                    themeVariant="primary"
                    type="submit"
                    disabled={isLoading}
                >
                    <span>{isLoading ? "Sending..." : "Send Message"}</span>
                    <span>→</span>
                </SpecularButton>

                {mailStatus.message && (
                    <span class={`font-mono text-xs ${mailStatus.status ? 'text-[var(--accent-emerald)]' : 'text-rose-400'}`}>
                        {mailStatus.message}
                    </span>
                )}
            </div>
        </form>
    )
}

export default ContactForm
