import { sealPath } from "@/lib/seal";

/** The card in a guest's hand. The rosette is drawn from the real signature, so no two are the same. */
export function Card({ seal }: { seal: Uint8Array }) {
  return (
    <g>
      <path d="M104 108c14 2 22-6 24-18" fill="none" />
      <g transform="rotate(8 130 66)">
        <path d="M106 38h48v56h-48z" fill="#fffaf0" />
        <path d={sealPath(seal, 17)} transform="translate(130 60)" fill="#e5482d" strokeWidth="0" />
        <path d="M116 84h28" strokeWidth="4" />
      </g>
    </g>
  );
}
