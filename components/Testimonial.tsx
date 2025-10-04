type Props = { quote: string; author: string; role?: string };

export default function Testimonial({ quote, author, role }: Props) {
  return (
    <blockquote className="p-0">
      <p className="text-lg text-soft/95">“{quote}”</p>
      <footer className="mt-3 text-sm text-soft/70">— {author}{role ? `, ${role}` : ''}</footer>
    </blockquote>
  );
}
