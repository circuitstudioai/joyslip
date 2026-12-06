# Assets: provenance and licence notes

**Not legal advice.** This records facts and what the generator's terms require. Images and other assets are licensed Apache-2.0, the same as the code (PRD D21, decided 2026-12-05 08:55 ET).

## 1. Inventory and provenance


All Higgsfield images: generator **Higgsfield** (MCP), model `gpt_image_2_6`, quality `low`, resolution `1k`, **0.75 credits each**. Generated Dec 5, 2026 (America/Toronto). Prompts: `assets/prompts.json` (shared STYLE RULES block: flat screen-print look, ink outlines, hard shadows, fixed palette, no text/logos/people/faces/hands). Each of the seven kept PNGs carries an embedded `hf-job-id` and C2PA / JUMBF provenance marks (claim generator reported as "OpenAI Media Service API", software agent "API" / "gpt-image", digital source type `trainedAlgorithmicMedia`). Designer instruction and Higgsfield terms (§5.5 / §6.4): **do not strip** `hf-job-id` or other provenance marks. A later exiftool survey of the draft copies (5 Dec 2026) found no GPS or camera EXIF on any image in this tree.

| File | Size | Job ID | Credits |
|---|---|---|---|
| `assets/hero-sunday-card-table.png` | 1024×688 (3:2) | 1b727c48-8b23-4e27-8fad-0280cedf4118 | 0.75 |
| `assets/onboarding-1-breather.png` | 1168×880 | 77a2be8c-3327-437a-a547-6a9d0f545c37 | 0.75 |
| `assets/onboarding-2-who-and-budget.png` | 1168×880 | e70c584a-0995-47a3-80dc-ddbd7a35de18 | 0.75 |
| `assets/onboarding-3-nudges.png` | 1168×880 | 5da5938e-0f8e-4f63-b8eb-5e5f0d603553 | 0.75 |
| `assets/empty-1-shelf.png` | 1168×880 | 10f997e3-b8b7-41d0-a78d-543ed4088260 | 0.75 |
| `assets/empty-2-paused.png` | 1168×880 | 3d4d2807-ca37-4ba4-a9ed-97823f0b1988 | 0.75 |
| `assets/empty-3-between-cards.png` | 1168×880 | acb793ef-7947-43d9-a35b-34198281023f | 0.75 |
| **Kept subtotal** | | | **5.25** |
| `assets-rejected/hero-z_image-attempt1-REJECTED.png` | | 5e30bfca-8efb-4735-a61c-1077713ef8b8 (`z_image`) | 0.15 |
| `assets-rejected/hero-z_image-attempt2-REJECTED.png` | | ce4582a2-bb1d-428e-96b9-1dfac1fe5406 (`z_image`) | 0.15 |
| **Rejected subtotal** (soft shadows, inconsistent outlines; not used) | | | **0.30** |
| **Total spent** | | | **5.55 of the 8.75 cap** |

The rejected files and the `assets-rejected/` folder are **not** in this public tree. They are listed only as a spend and job-id record.

Balance: before 105.85, after 100.30 (checked with the `balance` tool; difference 5.55). Plan: pro. Two extra generate calls were refused for the 4-concurrent-job limit and were not charged.

Original, non-generated assets: `assets/family-art/*.svg` (8 vector illustrations, drawn in code by `screens/src/art.py`) and all HTML/CSS screens. No AI involved. These are Apache-2.0, with no Higgsfield terms limits.

## 2. What the generator's terms say

Source: Higgsfield Terms of Use, https://higgsfield.ai/terms (last updated 23 October 2026). First recorded 5 December 2026. Re-read by Product on 5 December 2026 from the live page.

Confirmed:

- **§4.4** Higgsfield "does not claim ownership of any of your Inputs or Outputs, nor does it restrict your commercial use of Outputs." Rights in exported Outputs survive cancellation or account deletion, and you "may transfer or sublicense your rights in Outputs." Company may use Inputs and Outputs to train its own models, unless the customer is on an Enterprise Agreement. A consumer can stop that going forward by deleting the content or the account (§16.5). Outputs "may not be unique across users."
- **§5.2(iv)** You shall not, and shall not permit any third party to, use the Service, any Outputs, or data derived from them to train, fine-tune, distill, or otherwise transfer knowledge to a machine-learning model, except models you train with your own Inputs (not Company's Outputs), or written permission. This is why `NOTICE` must say those images may not be used to train machine-learning models. Apache-2.0 alone would not say that.
- **§5.1(iii)** You shall not use Outputs to develop, modify, fine-tune, distill, or improve a product or service that competes with Higgsfield, including any AI or ML system, except as allowed under §5.2(iv).
- **§5.2(xi) and §11.7** You shall not represent that any Output is human-generated. Developer terms also require any AI-generated-content disclosures that law requires.
- **§5.5 and §6.4** Where law requires it, disclose that Output is artificially generated or manipulated. Do not remove, alter, or obscure provenance signals or markings Company applies (for example C2PA). Company does not warrant that a mark is on every Output. Keep the embedded `hf-job-id` metadata.
- **§13.2** No warranty of originality, uniqueness, legality, or non-infringement. Clearance is ours.
- **§16.5** After account deletion, Generated Assets are kept 30 days, then deleted from Higgsfield's systems. **Keep these local files in the repo.**

Not confirmed as required by the Terms themselves:

- **§11.8** requires "appropriate attribution" in a Developer Application only where Higgsfield's documentation or brand guidelines say so. Product did not find those guidelines on 5 December 2026. Circuit Dev should verify before M18 adds a public "Generated with Higgsfield" credit. The inventory in section 1 is our own provenance record, not a claimed terms duty.

## 3. Risks to flag for the maintainers

1. **Copyrightability.** Many jurisdictions limit or deny copyright for purely AI-generated images, so an Apache licence may not give exclusive rights. Releasing them is still fine. Do not promise exclusivity.
2. **Clearance is ours.** Higgsfield disclaims originality. Each image was reviewed by eye: no people or faces, no text, no logos, no recognisable third-party characters or brands. Prompts name no artist, brand or franchise.
3. **Training use.** Higgsfield may train on Inputs and Outputs (§4.4). We may not train on them or allow others to (§5.2(iv)). Prompts contain no personal data.
4. **Disclosure.** Where law requires it, the README and the site footer must say the Higgsfield illustrations are AI-generated (§5.5, §11.7). Do not call them human-made.
5. **Terms can change.** Re-check the terms page before the public release. The spend and generation were done under the 23 October 2026 version, which was still the live text on 5 December 2026.

## 4. Decision (PRD D21, 2026-12-05 08:55 ET)

- **Images and other assets, including this folder, are Apache-2.0**, the same as the code (D21). The earlier separate-licence proposal for assets is dropped.
- Hobby text under `content/` is also Apache-2.0 (PRD D25, 5 Dec 2026, 09:09 ET). One `LICENSE` covers code, assets and content.
- For Higgsfield Outputs only, `NOTICE` (and this file) must keep the terms-required lines: the images may not be used to train machine-learning models; they must not be presented as human-generated; disclose AI generation where law requires; do not strip provenance marks or `hf-job-id` metadata.
- Family-art SVGs are original and Apache-2.0, with no Higgsfield training limit.
- Keep PNGs unmodified. If a resized or cropped version is shipped (for example WebP), keep the originals and the job ID list.
- Do not use these images to represent a real product claim, a person or a testimonial.
- A public "Generated with Higgsfield" credit waits on Circuit Dev's check of §11.8 (docs and brand guidelines).
