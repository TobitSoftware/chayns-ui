---
{
  "name": "EntityPicker",
  "package": "@chayns-ui/business",
  "category": "Business",
  "status": "implemented",
  "useWhen": ["Select people, chayns sites or UAC groups from a local collection or permission-aware search adapter."],
  "doNotUseWhen": ["Use SearchBox for arbitrary domain models and TeamTalkInput for TeamTalk membership."],
  "alternatives": ["SearchBox", "TeamTalkInput"],
  "combinations": ["SearchBox", "Avatar", "SectionState"],
  "sourceReferences": ["https://tappqa.tobit.com/Bodywork/Designsystem/", "../search-box/search-box-specification.md", "../../01-decisions/ui-decision-register.md"],
  "checkedOn": "2026-12-16",
  "stories": ["Business/EntityPicker:Assignment","Business/EntityPicker:AllKinds", "Business/EntityPicker:SinglePerson", "Business/EntityPicker:Remote", "Business/EntityPicker:FailedSearch"]
}
---
# EntityPicker

ENTITYPICKER-001–003 and SEARCH-012 govern this Business composition. The
logic reference is chayns-components/packages/person-finder (PersonFinder,
PersonFinderProvider and types/personFinder, reviewed 2026-12-16). Selection
is controlled via value and onValueChange. Each EntityPickerEntry carries
kind, id, name and optional image URL. A person or site has a nonempty string
ID, a UAC group a numeric ID. Use the pair for identity everywhere. Preserve
source order and the first result for each pair. Require unique values.
kinds defaults to person and site. uac is opt-in. Exclude ownPersonId when
provided and all excluded identities from suggestions. Never mutate value
as a result of a filter. maxItems follows SearchBox including zero and one.

Supply exactly one source. entries filters trimmed case-insensitive name or ID
immediately. search receives query, kinds and AbortSignal. It returns one ranked
list, including initial suggestions for an empty query. The application owns
authorization, relation priority, group scope, service integration and paging.
Throttle starts to 500 ms with trailing latest input. Cancel superseded work
and ignore stale completions including errors. Search only during interaction.
Distinguish empty, loading and failure via localized SectionState status.
A subsequent search retries. No automatic selection or free-form values.

Compatible input props and ref target the SearchBox input. Inherit combobox
ownership and omissions. value and onValueChange own selection, labels provide
placeholder, suggestions heading, loading, empty, error, full localized entry
text including kind and removal names. Require aria-label or aria-labelledby.
Consumer focus, change, key and blur handlers run first, preventDefault cancels
internal action. Focus or typing opens results. Arrow keys navigate, Enter
selects and clears query, Escape and Tab dismiss without selection. Input keeps
focus on selection. Backspace and chip removal follow SearchBox. Disabled and
readOnly prevent editing. Selected suggestions remain marked and unavailable.
Use Core Avatar, SearchBox and SectionState only. Inherit their density, focus,
target size, contrast, overflow, reflow and reduced motion. No custom CSS.
Acceptance covers all types, ID collisions, local search and exclusions,
limits, keyboard, async timing, errors, focus, cancellation and controlled updates.


### Administration · READY · 2026-12-16

In assignment mode use a native TextField and List.Item.Action buttons with Avatar, localized action/pending/error. Omit chip callbacks. value is the current assignment set. Filter it by composite identity. Preserve query and announce failures. Tab reaches each action. Enter/Space adds once per ID. Return focus to the input on removal of the focused action only. Abort on unmount. Forward compatible input props, native handlers first with preventDefault cancellation. Test concurrent saves, exclusion, failure and cancellation. Existing Bodywork mapping and reduced-motion rules remain in force. No new design review pending. Evidence: Assignment.


## Loading presentation review · 2026-12-17

The existing localized `labels.loading` is the visible SectionState heading
and belongs to the status region while a remote request is pending. The
Remote story checks that the heading appears and focus stays in the input.
A visually hidden loading message with a persistent status announcement
requires a confirmed display contract (LOADING-001).
