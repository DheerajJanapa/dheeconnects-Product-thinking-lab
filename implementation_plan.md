# PTL Studio — Full CMS Overhaul

## Goal
Transform PTL Studio into a founder-grade CMS with full CRUD, Supabase as the single source of truth, real error handling, success toasts, taxonomy management, and content tables for all content types.

---

## Root Cause Analysis

| Issue | Root Cause |
|---|---|
| Publish fails | Supabase RLS may block anon inserts; error is silently caught |
| Dropdowns empty | Tables exist in Supabase but fetch returns empty — likely RLS `SELECT` blocked |
| Add taxonomy fails | RLS blocks `INSERT` on taxonomy tables for anon role |
| Dropdown doesn't refresh | Only refreshes if insert succeeds; fails silently |
| No CRUD | `api.js` only has `create*`, no `update*` or `delete*` |
| Hardcoded data | `App.jsx` falls back to `STATIC_PTLS` from `data/ptls.js` |
| No toasts | Messages are only inline text, no visual system |
| No content table | No list/manage view exists |

> [!IMPORTANT]
> **Supabase RLS must be fixed** — The anon key can only SELECT/INSERT/UPDATE/DELETE if Row Level Security policies allow it. After code changes, you'll need to verify Supabase RLS policies for: `taxonomy_domains`, `taxonomy_lenses`, `taxonomy_types`, `ptls`, `frameworks`, `experiences`, `pulse_updates`. Either disable RLS for these tables or add `USING (true)` policies. Instructions provided at end of plan.

---

## Proposed Changes

### 1. Services Layer

#### [MODIFY] [api.js](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/services/api.js)
- Add `updatePTL(id, data)`, `deletePTL(id)` to `ContentAPI`
- Add `updateFramework`, `deleteFramework`
- Add `updateExperience`, `deleteExperience`
- Add `updatePulseUpdate`, `deletePulseUpdate`
- Add `deleteDomain`, `deleteLens`, `deleteType`, `updateDomain`, `updateLens`, `updateType` to `TaxonomyAPI`
- Surface detailed error messages (throw `new Error(error.message)`)

---

### 2. Toast Notification System

#### [NEW] `src/components/Toast/Toast.jsx`
- Global toast container mounted in `PTLStudio.jsx`
- `useToast` hook: `{ toast, showToast }` — `showToast(msg, type)` where type = `'success' | 'error' | 'info'`
- Auto-dismiss after 3s
- Slide-in animation from bottom-right

#### [NEW] `src/components/Toast/Toast.css`

---

### 3. PTLStudio Shell — Major Rewrite

#### [MODIFY] [PTLStudio.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/pages/PTLStudio/PTLStudio.jsx)
New sidebar structure:

```
CONTENT TYPES
  PTL Breakdown    → sub-tabs: [New] [Manage]
  Framework        → sub-tabs: [New] [Manage]
  Experience       → sub-tabs: [New] [Manage]
  Pulse Update     → sub-tabs: [New] [Manage]

SYSTEM
  Taxonomy Manager → (Domains | Lenses | Types)
```

- Toast context provided at this level
- `activeTab` + `activeView` state (`'new' | 'manage'`)
- On publish/save/edit/delete: call `showToast`

#### [MODIFY] [PTLStudio.css](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/pages/PTLStudio/PTLStudio.css)
- Add styles for content table, sub-tabs, taxonomy manager, delete confirm modal, toast

---

### 4. Shared Content Table Component

#### [NEW] `src/pages/PTLStudio/sections/ContentTable.jsx`
Generic table used in all "Manage" views:
- Props: `items`, `columns`, `onEdit`, `onDelete`
- Shows: title, status badge (published/draft), created date
- Delete shows inline confirmation row
- "Edit" sets the form into edit mode

---

### 5. Taxonomy Manager Component

#### [NEW] `src/pages/PTLStudio/sections/TaxonomyManager.jsx`
- Three sub-sections: Domains, Lenses, PTL Types
- Each section: inline add, list with delete button
- Edit name inline (click to edit)
- Shows item count per category

---

### 6. Form Upgrades (Edit Mode)

All four forms will support an `editingItem` prop:

#### [MODIFY] [PTLForm.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/pages/PTLStudio/forms/PTLForm.jsx)
- If `editingItem` is passed: pre-fills form, submit calls `updatePTL`, title shows "Edit PTL"
- On success: calls `onSuccess()` callback → parent triggers list refresh + toast

#### [MODIFY] [FrameworkForm.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/pages/PTLStudio/forms/FrameworkForm.jsx)
- Same edit mode pattern

#### [MODIFY] [ExperienceForm.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/pages/PTLStudio/forms/ExperienceForm.jsx)
- Same edit mode pattern

#### [MODIFY] [PulseForm.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/pages/PTLStudio/forms/PulseForm.jsx)
- Same edit mode pattern

---

### 7. TaxonomySelect Fix

#### [MODIFY] [TaxonomySelect.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/components/TaxonomySelect/TaxonomySelect.jsx)
- Add proper error state display (not just `alert()`)
- Propagate `onRefresh` trigger to parent after add
- Show error inline if fetch fails

---

### 8. Remove Hardcoded Data Fallback

#### [MODIFY] [App.jsx](file:///d:/DheeConnects/Product%20Thinking%20Lab/PTL%20APP/src/App.jsx)
- Remove `import { PTLS as STATIC_PTLS }` fallback behavior
- Start with empty array, render empty state if Supabase returns nothing
- Keep static imports only for `FRAMEWORKS` until live FW CRUD is ready

---

## Supabase RLS Fix (Manual Step Required)

> [!CAUTION]
> After code is deployed, go to **Supabase → Table Editor → [each table] → RLS → Add Policy** and add:
> - `SELECT`: `USING (true)`  
> - `INSERT`: `WITH CHECK (true)`  
> - `UPDATE`: `USING (true)`  
> - `DELETE`: `USING (true)`  
>
> Tables: `taxonomy_domains`, `taxonomy_lenses`, `taxonomy_types`, `ptls`, `frameworks`, `experiences`, `pulse_updates`
>
> Alternatively: run in SQL Editor: `ALTER TABLE taxonomy_domains DISABLE ROW LEVEL SECURITY;` (repeat for each table).

---

## File Summary

| File | Status |
|---|---|
| `src/services/api.js` | MODIFY |
| `src/components/Toast/Toast.jsx` | NEW |
| `src/components/Toast/Toast.css` | NEW |
| `src/pages/PTLStudio/PTLStudio.jsx` | MAJOR REWRITE |
| `src/pages/PTLStudio/PTLStudio.css` | MODIFY |
| `src/pages/PTLStudio/sections/ContentTable.jsx` | NEW |
| `src/pages/PTLStudio/sections/TaxonomyManager.jsx` | NEW |
| `src/pages/PTLStudio/forms/PTLForm.jsx` | MODIFY |
| `src/pages/PTLStudio/forms/FrameworkForm.jsx` | MODIFY |
| `src/pages/PTLStudio/forms/ExperienceForm.jsx` | MODIFY |
| `src/pages/PTLStudio/forms/PulseForm.jsx` | MODIFY |
| `src/components/TaxonomySelect/TaxonomySelect.jsx` | MODIFY |
| `src/App.jsx` | MODIFY |

---

## Verification Plan
1. Open `/ptl-studio` — passcode unlock should work
2. Check Domain/Lens/Type dropdowns populate from Supabase
3. Create a new PTL → confirm toast + appears in Manage tab
4. Edit PTL → confirm form pre-fills, update saves correctly
5. Delete PTL → confirm removed from list
6. Add new taxonomy term → confirm dropdown refreshes
7. Delete taxonomy term → confirm removed
8. Save draft → confirm status shows "draft" in table
