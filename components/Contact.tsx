export default function Contact() {
  return (
    <section id="contact" className="p-10">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>

      <form className="flex flex-col gap-4 max-w-md">
        <input placeholder="Name" className="p-2 border rounded" />
        <input placeholder="Email" className="p-2 border rounded" />
        <textarea placeholder="Message" className="p-2 border rounded" />
        <button className="bg-primary text-white p-2 rounded">
          Send
        </button>
      </form>
    </section>
  );
}