---
title: "Zero-Retention Witness Isolation Across Multi-GPU Prover Clusters"
subtitle: "Locked RAM pages, DMA staging guards and panic-safe zeroization."
description: "Engineering architecture behind Nullproof's Hosted Prover Cluster: keeping private witness inputs out of swap, logs and residual GPU device memory."
date: 2026-10-28
author: tomas-kline
paperId: "NP-NOTE-011"
tags: ["prover-cluster", "enclaves", "memory-safety"]
plate: "horizon"
readout: "0 BYTES WRITTEN TO DISK · DETERMINISTIC DROP ZEROIZATION"
featured: false
draft: false
---

## The hidden persistence hazards in cloud provers

Teams adopting zero-knowledge proofs for solvency attestations (`NP-CIR-02`) or proprietary ML inference (`NP-CIR-04`) often outsource heavy polynomial proving to multi-GPU servers. Even when transport uses TLS 1.3, conventional cloud workers leak private witness inputs through three unglamorous OS pathways:

1. **Kernel swap eviction** — transient memory pressure flushes heap pages containing raw account balances onto unencrypted NVMe swap partitions.
2. **Crash dumps & allocator reuse** — a panicked worker thread leaves unzeroed witness polynomials inside recycled allocator arenas or core files.
3. **Pinned DMA staging buffers** — host-to-GPU PCIe transfer buffers remain populated in both host pinned RAM and GPU HBM until overwritten by a later tenant's job.

## Non-swappable `WitnessArena` design

Every worker node in the {{site.name}} Hosted Prover Cluster runs with swap disabled at kernel boot (`swapoff -a`, `RLIMIT_CORE = 0`) and allocates per-request witness traces inside a pre-faulted, `mlock`-pinned `WitnessArena`:

```rust
pub struct WitnessArena {
    ptr: NonNull<u8>,
    cap: usize,
    device_stream: DeviceBufferHandle,
}

impl Drop for WitnessArena {
    fn drop(&mut self) {
        // 1. Synchronous device memset + stream barrier before releasing GPU slot
        self.device_stream.zeroize_and_sync();
        // 2. Volatile host overwrite that LLVM cannot dead-store-eliminate
        unsafe {
            for offset in 0..self.cap {
                core::ptr::write_volatile(self.ptr.as_ptr().add(offset), 0u8);
            }
            core::sync::atomic::compiler_fence(core::sync::atomic::Ordering::SeqCst);
            libc::munlock(self.ptr.as_ptr().cast(), self.cap);
        }
    }
}
```

## Overhead measurements

| Protection Layer | Median Added Latency (1M Gates) | Residual Bytes on Panic Dump |
| --- | --- | --- |
| Pre-faulted `mlock` host arena | +1.4 ms | 0 B |
| Volatile host wipe on `Drop` | +2.1 ms | 0 B |
| Synchronous GPU HBM zero-fill | +3.8 ms | 0 B |
| **Total isolation overhead** | **+7.3 ms (0.5% of prove time)** | **0 B verified (Vane Q2 audit)** |

Adding `7.3 milliseconds` to a `1.42-second` proving job is a trivial price for ensuring that multi-tenant workers hold zero residual witness state the instant a receipt leaves the socket.
