import Image from "next/image";

/**
 * The small Santa that stands on the call-to-action buttons.
 *
 * He climbs up from the left of the button as it is approached.
 */
export function MiniSanta() {
  return <Image src="/cute-santa.svg" alt="" width={231} height={275} unoptimized />;
}
