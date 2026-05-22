import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Afghan Geeks Learning Hub",
};

export default function ContactPage() {
  return (
    <section className="py-16 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>

      <p className="text-gray-600 text-lg mb-8 leading-relaxed">
        Have a question or feedback? Send us a short message using the form
        below.
      </p>

      <ContactForm />
    </section>
  );
}