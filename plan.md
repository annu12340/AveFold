# Project plan

## Objective and scope
Create a polished, responsive personal developer profile as a locally opened HTML page. Show a name, role, introduction and three skills; provide a persistent theme switch and a way to copy the LinkedIn profile link.

## Stack and constraints
HTML5, a local CSS stylesheet and a local vanilla JavaScript file only. No build step, external fonts, images, packages or network requests. Use public professional details from the LinkedIn profile and matching GitHub profile.

## Approach
1. Define the plan, visual design and acceptance tasks.
2. Build semantic markup and responsive styles.
3. Add theme persistence and clipboard interaction with fallbacks.
4. Verify behavior, layout and accessibility; record results in task.md.

## Risks
Storage may be blocked for local files; keep the toggle usable in memory. Clipboard access may be unavailable; offer manual copying. Long text and narrow screens must wrap.

## Definition of done
All profile content is visible; themes follow the system until explicitly chosen and persist when storage is available. Copy provides feedback, keyboard controls work, and layouts fit mobile through desktop. The page opens without dependencies or console errors.
