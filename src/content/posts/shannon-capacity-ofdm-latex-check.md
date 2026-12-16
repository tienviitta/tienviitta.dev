---
title: "Shannon capacity and OFDM: a LaTeX check"
pubDatetime: 2026-12-16T12:00:00+02:00
description: "Draft post to check inline and block LaTeX rendering with a Shannon capacity and OFDM example."
tags:
  - dsp
  - l1
draft: true
---

This draft checks that KaTeX renders math on the site. Inline math like the spectral efficiency $\eta = \log_2(1 + \mathrm{SNR})$ should sit within the line.

## Shannon capacity

For an AWGN channel with bandwidth $B$ and signal-to-noise ratio $\mathrm{SNR}$, the capacity is

$$
C = B \log_2\left(1 + \mathrm{SNR}\right) \quad \text{bits/s}
$$

## OFDM symbol

An OFDM symbol with $N$ subcarriers, each carrying $X_k$, is built with an inverse DFT:

$$
x[n] = \frac{1}{\sqrt{N}} \sum_{k=0}^{N-1} X_k \, e^{\,j \frac{2\pi}{N} k n}, \qquad n = 0, \ldots, N-1
$$

A wide equation should scroll sideways on a narrow screen instead of breaking the layout:

$$
\hat{\mathbf{h}} = \underbrace{\left(\mathbf{F}_{\mathrm{p}}^{H} \mathbf{F}_{\mathrm{p}} + \lambda \mathbf{R}_{\mathrm{hh}}^{-1}\right)^{-1}}_{\text{regularised LS}} \mathbf{F}_{\mathrm{p}}^{H} \mathbf{y}_{\mathrm{p}} \quad \text{with} \quad \mathbf{R}_{\mathrm{hh}} = \mathbb{E}\left[\mathbf{h}\mathbf{h}^{H}\right]
$$
