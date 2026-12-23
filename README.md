# Point Ledger

[![Build, test, and deploy to Pages](https://github.com/systemslibrarian/crypto-lab-point-ledger/actions/workflows/deploy.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-point-ledger/actions/workflows/deploy.yml)

An interactive lab for exploring secp256k1 quantum resource estimates, classical dialog multiplication, and the limits of Fiat-Shamir fuzz-test evidence.

## What It Is

A teaching demo, not production cryptography. Resource-estimate comparisons are cited calculations; the executable experiments use classical BigInt arithmetic, a dialog multiplication routine, and SHA-256/SHAKE-based test selection. The lab does not execute a quantum circuit, recover cryptocurrency keys, generate a zero-knowledge proof, or submit a benchmark result.

## When to Use It

Use it to compare resource-accounting assumptions, inspect multiplication and replay, and see why a finite fuzz-test sample cannot prove correctness on every input. Do not use this code to protect funds or treat a passing sample as a proof of quantum capability or cryptographic security.

## What Can Go Wrong

- Resource figures with different gate accounting, interfaces or correctness assumptions are not directly interchangeable.
- A fixed iteration or register-width budget can fail on some inputs even when a sampled batch passes.
- Repeatedly choosing test seeds changes what a passing selected sample establishes. Test-selection evidence is distinct from an independent correctness proof.

The page's scope and source locators are maintained in `src/sources.ts`; executable mechanisms live in `src/dialog.ts` and `src/fuzz.ts`.

## Live demo

https://systemslibrarian.github.io/crypto-lab-point-ledger/

## Run locally

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm test
npm run build
npm run test:a11y
```

Pushes to `main` deploy through GitHub Actions after the unit, production-build, and WCAG A/AA browser gates pass. Pull requests run the same gates without publishing. A deployment can also be started manually from the **Build, test, and deploy to Pages** workflow.
## Further reading

<!-- BEGIN GENERATED FURTHER READING -->

The research papers and specifications behind this lab: where each construction comes from, the attacks and analyses that test it, and the standards it follows. Each note says what that source adds to this lab.

- **Original quantum discrete-logarithm algorithm.** Peter W. Shor. Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer. SIAM Journal on Computing 26(5), 1997, pp. 1484–1509. [doi:10.1137/S0097539795293172](https://doi.org/10.1137/S0097539795293172). Gives efficient algorithms for factoring and for discrete logarithms on a hypothetical quantum computer; the elliptic-curve form of its discrete-logarithm algorithm is the computation whose cost the ledger exhibit counts.
- **Earlier elliptic-curve resource estimate.** Martin Roetteler, Michael Naehrig, Krysta M. Svore, Kristin E. Lauter. Quantum Resource Estimates for Computing Elliptic Curve Discrete Logarithms. Advances in Cryptology – ASIACRYPT 2017, pp. 241–270, 2017. [doi:10.1007/978-3-319-70697-9_9](https://doi.org/10.1007/978-3-319-70697-9_9). Estimates the quantum resources needed to compute elliptic-curve discrete logarithms; it predates the ledger exhibit's 2026 rows and is not one of them, so check its gate accounting before setting its figures beside them.
- **Secp256k1 resource estimates behind the ledger.** Ryan Babbush, Adam Zalcman, Craig Gidney, Michael Broughton, Tanuj Khattar, Hartmut Neven, Thiago Bergamaschi, Justin Drake, Dan Boneh. Securing Elliptic Curve Cryptocurrencies against Quantum Vulnerabilities: Resource Estimates and Mitigations. PRX Quantum 7(3), 031001, 2026. [doi:10.1103/j3xf-bw18](https://doi.org/10.1103/j3xf-bw18). The journal version of arXiv 2603.28846, the Google paper this lab reads: Shor's algorithm for the secp256k1 discrete-logarithm problem in at most 1,200 logical qubits and 90 million Toffoli gates, or 1,450 qubits and 70 million, validated with the zero-knowledge proof that the proof exhibit examines, and the fast-clock machines and on-spend attacks that the ledger's block-time race models.
- **Open benchmark for point-addition circuits.** Jieyi Long, Theodore Pender, Zhao Huang, Manuel B. Santos, et al. ECDSA.Fail: Open Autoresearch for Optimizing Elliptic-Curve Point Addition in Shor's Algorithm. arXiv preprint 2609.09582, 2026. [doi:10.48550/arxiv.2609.09582](https://doi.org/10.48550/arxiv.2609.09582). Reports a public leaderboard of reversible secp256k1 point-addition circuits scored by peak qubits times average Toffoli count, and a windowed-compatible variant with 0.99809 empirical success on 100,000 random inputs; the ledger's ECDSA.Fail rows and the test-set exhibit's 0.99809 figure come from it.
- **Weak Fiat-Shamir attacks on proof systems.** Quang Dao, Jim Miller, Opal Wright, Paul Grubbs. Weak Fiat-Shamir Attacks on Modern Proof Systems. 2023 IEEE Symposium on Security and Privacy, pp. 199–216, 2023. [doi:10.1109/sp46215.2023.10179408](https://doi.org/10.1109/sp46215.2023.10179408). Surveys open-source implementations of modern proof systems, finds 30 that use the weak Fiat-Shamir transformation across 12 proof systems, and develops knowledge-soundness attacks on four of those systems; like the proof exhibit's checker bugs, it shows that a proof is only as sound as the code that implements it.
- **SHA-256 component.** National Institute of Standards and Technology (US). Secure Hash Standard (SHS). FIPS 180-4, NIST, 2015. [doi:10.6028/NIST.FIPS.180-4](https://doi.org/10.6028/NIST.FIPS.180-4). The hash-function standard for the local test-selection component.
- **SHAKE component.** National Institute of Standards and Technology (US). SHA-3 Standard: Permutation-Based Hash and Extendable-Output Functions. FIPS 202, 2015. [doi:10.6028/NIST.FIPS.202](https://doi.org/10.6028/NIST.FIPS.202). The extendable-output function standard for local test selection.

<!-- END GENERATED FURTHER READING -->

The page and this list share `src/reading.json`. Run `npm run reading:write` in the application directory after editing it; the build runs `npm run reading:check`. [The verification record](docs/doi-verification.json) records bibliographic metadata and editions. Existing cryptographic code and dated research claims are unchanged.

## Related demos

<!-- BEGIN GENERATED RELATED DEMOS -->

- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/)
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/)
- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/)
- [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/)
- [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/)

<!-- END GENERATED RELATED DEMOS -->
