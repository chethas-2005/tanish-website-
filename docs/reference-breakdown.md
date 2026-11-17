# SBS Margarete Reference Breakdown

Source URL: `https://www.sbs.com.au/margarete/`

## Key Architecture & Interactive Flow

1. **Chapter Structure (`.chapter-box`)**:
   - Initial state: `.chapter-box.closed` (height ~100px or collapsed, only top seam visible).
   - `.cloth`: Contains `.cloth-top` (the seam with `.cloth-animation`, `.thread-animation-outer`, and `.string` thread frames), and `.cloth-bottom` (full fabric sheet covering the chapter).
   - Click trigger: User pulls the thread or clicks `.cloth-top` / `.click-box`.
   - Thread animation: 26 active frames from `images/string/{n}/SBS010_Threads Animation_1_00000.png` to `00049.png` (even frame numbers).
   - Cloth animation: 6 frames (`bg-cloth-animation-frame-1.png` to `frame-6.png`).
   - `.cloth-bottom`: Background fabric sheet (`bg.png` repeat).
   - Once opened: `.chapter-box` expands to `height: auto`, `.cloth` falls/disappears, revealing `.chapter` with `.chapter-shadow-top` and `.chapter-shadow-bottom`.

2. **Chapter Background & Inner Styling**:
   - Wallpaper: `images/bg-chapter.jpg` (deep crimson damask fabric pattern).
   - Seam shadows: `images/bg-shadow-top.png` (`padding-bottom: 6%`) and `.chapter-shadow-bottom`.
   - Seam divider top: `images/bg-chapter-top_sm2.png`.
   - Carousel / Cards: `.carousel-box` inside `.chapter`.

3. **Thread Sets by Chapter**:
   - Chapter 1: `images/string/1/...`
   - Chapter 2 (part 1): `images/string/2/...`
   - Chapter 2 (part 2): `images/string/3/...`
   - Chapter 3 (part 1): `images/string/4/...`
   - Chapter 3 (part 2): `images/string/5/...`
   - Credits: `images/string/6/...`

4. **Decorative Motifs & Separators**:
   - `images/icon-seperator.png` (small diamond/stitch flourish).
   - `images/icon-pen.png` / `chapter-sep`.
   - `images/icon-flower.png`.
   - `images/arrow-up.png` and `images/arrow-down.png`.
   - `images/title-chapter1.png`, `title-chapter2.png`, `title-chapter3.png`.
