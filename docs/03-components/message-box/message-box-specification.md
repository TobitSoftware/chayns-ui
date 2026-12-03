---
{
 "name":"MessageBox", "package":"@chayns-ui/core", "category":"Core","status":"implemented",
 "useWhen":["Give contextual information within a page, panel or form."],
 "doNotUseWhen":["A region-wide status belongs in a Banner; field errors belong at the control."],
 "alternatives":["Banner"], "combinations":["Button"],
 "sourceReferences":["https://tappqa.tobit.com/Bodywork/DesignSystem/#/komponenten/status"],
 "checkedOn":"2026-12-03", "stories":["Core/MessageBox:Neutral","Core/MessageBox:Admin","Core/MessageBox:Warning","Core/MessageBox:UrgentWarning"]
}
---
# MessageBox

A presentational Core leaf. The user confirmed the complete public scope on 2026-12-03. A div with the explicit note or alert role receives compatible native props and the forwarded ref. The static role is note. A warning that appears dynamically may explicitly set role to alert. Tone alone never triggers an announcement. A localized heading names the note via aria-labelledby; consumer native naming attributes take precedence. headingLevel selects the native h1…h6, default 3. children supply localized phrasing content in the paragraph, icon supplies an optional decorative Regular glyph, and action supplies a follow-up control after the text. No dismissal, implicit action, generated sentences, live data or local density. Only supplied interactive children join tab order. Native events propagate unchanged.

Bodywork .message-box and its element rules: flex start, gap k12, padding k16, border 1px, radius 12. Neutral uses surface-2/input-border; admin tint/accent-300; warning warning-bg/warning. The admin and warning icon surfaces use surface, k32 square, 10px radius, icon size and accent or warning foreground. The neutral example has no icon, so neutral with an icon uses inherited text color. Heading is fs-body / 600 / 1.4 with k4 below, paragraph text-2 / fs-meta / 1.55. Actions wrap with k8 gap and k12 spacing. Density follows the scale; radius and border stay fixed. Allow wrapped words/content at narrow widths. No motion. Actions retain their own visible focus and hit areas. The localized heading and body convey meaning independently of the optional icon and color. The static container acquires no focus when a warning appears.
