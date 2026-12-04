import Image from "next/image";

export function Wordmark({ priority = false }: { priority?: boolean }) {
  return <Image src="/pixel/wordmark.svg" alt="Makeathon 9.0" width={458} height={76} priority={priority} className="event-wordmark" />;
}
