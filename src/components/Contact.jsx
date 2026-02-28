import "../styles/Contact.css";
import { Mail, Phone, Instagram } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

export default function Contact() {

    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            "service_0zuz5yc",
            "template_xfjojht",
            form.current,
            "IoMfKe_MlhTpORCXf"
        )
        .then(() => {
            alert("Message sent!");
            form.current.reset();
        })
        .catch((error) => {
            console.log(error);
            alert("Failed to send");
        });
    };

    return (
        <section id="contact" className="contact">
            <div className="contact-wrapper">

                <div className="contact-info">
                    <h2>Contact</h2>
                    <p>Tell me about your idea. I’ll bring it to life.</p>

                    <div className="contact-links">
                        <a href="mailto:deepanshuthapa39@gmail.com">
                            <Mail size={18} />
                            deepanshuthapa39@gmail.com
                        </a>

                        <a href="tel:9817035793">
                            <Phone size={18} />
                            9817035793
                        </a>

                        <a href="https://www.instagram.com/kalaclikz" target="_blank" rel="noopener noreferrer">
                            <Instagram size={18} />
                            Instagram
                        </a>
                    </div>
                </div>

                <div className="contact-form">
                    <form ref={form} onSubmit={sendEmail}>
                        <input type    ="text" name="name" placeholder="Your name" required />
                        <input type="email" name="email" placeholder="Your email" required />
                        <textarea name="message" placeholder="Message" required />
                        <button type="submit">Send Message</button>
                    </form>
                </div>

            </div>
        </section>
    );
}