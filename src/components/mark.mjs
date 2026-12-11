// Vector trace of assets/logo.png (the original BitSyncr mark).
export const markPaths = {
  silver: 'M370 257L616 257L473 512L511 512L513 514L660 772L680 803L680 807L374 807L224 545L216 527ZM416 324L408 334L311 509L397 509L496 336L501 324ZM332 583L336 594L417 735L554 735L467 583Z',
  orange: 'M649 257L698 257L732 315L689 384L674 357L603 484L632 526L635 527L746 339L856 528L703 793L649 700L688 626L694 632L700 645L703 644L769 530L746 487L742 482L735 492L721 520L630 674L520 486Z',
};

export const mark = (cls = 'mark') =>
  `<svg class="${cls}" viewBox="216 257 640 550" aria-hidden="true" focusable="false"><path class="mark-b" fill="#ddd" fill-rule="evenodd" d="${markPaths.silver}"/><path class="mark-s" fill="#ea9603" d="${markPaths.orange}"/></svg>`;
