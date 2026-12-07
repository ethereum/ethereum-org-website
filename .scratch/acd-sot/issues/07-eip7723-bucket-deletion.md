# 07 — EIP-7723's bucket deletion: amend it, or design around the loss?

Type: grilling
Status: open
Blocked by: 05

## Question

EIP-7723 (currently `Last Call`) *requires* deleting the inclusion buckets as a Meta EIP progresses:
PFI+DFI at `Review`, CFI at `Last Call`, SFI renamed to `Included` at `Final`. A shipped fork's Meta
EIP therefore cannot answer "what was declined, and when?" — the single most load-bearing thing
Forkcast records that has no upstream home.

Three routes:

**(a) Amend EIP-7723** to make the buckets append-only. Correct at the root, and EIP-7723 is still
`Last Call` so the window is open — but it needs EIP-editor and EL-specs buy-in, and it makes the
Meta EIP monotonically grow.
**(b) Design around it**: the Meta EIP keeps its lossy current-state view, and the dated history lives
in `ethereum/pm` where there is no mandate to delete anything.
**(c) Both**: history in pm now (unblocks the PoC), amendment proposed in parallel as the durable fix.

Note this is the one place where the PoC can *change the upstream format* rather than just read it, and
that EIP-7723 being in `Last Call` is a closing window. Also note `eipw` has no Hardfork-Meta-aware
lint at all, so whatever is decided is unenforced until someone writes one.
