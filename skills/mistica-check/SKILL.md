---
name: mistica-check
description: Check a Figma frame against the Mística design system (Telefónica) and list every colour, radius, font and spacing value that is off-token, with the token it should use. Use when someone asks to audit, lint or verify a Figma screen against Mística, or to fix off-token values.
---

# mistica-check

Audits a Figma frame against Mística, Telefónica's design system, and names each value that does not come from a token.

## Needs
- The Figma MCP server connected, with access to the file.
- Mística tokens: the `@telefonica/mistica` package or the `Telefonica/mistica-design` repository, for the brand being checked (Vivo, Movistar, O2 and others share the same token names).

## Steps
1. Ask for the Figma link and the brand. Read the frame with the Figma MCP (`get_design_context`, `get_variable_defs`).
2. Load the brand's tokens: colours, border radii, typography presets and spacing scale.
3. Walk every node in the frame and compare:
   - fills and strokes against colour tokens (bound variable, or exact hex match),
   - corner radius against radius tokens,
   - text style against the typography presets,
   - auto-layout padding and gap against the spacing scale.
4. Report a table: node name, property, current value, expected token, and whether the value is bound to a variable.
5. Offer fixes. Apply only the ones the user approves, by binding each node to the right variable, then run the check again and report what is still off.

## Notes
- A value that matches a token's hex but is not bound to the variable is still reported, as "unbound".
- Components from the Mística library are skipped unless they are detached.
- Never invent a token: if no token is close, say so and leave the value for the designer.
