# Critical Fix: Extension Load Error "[object event]"

## Problem
Extension failed to load with error: `[object event]`

## Root Cause
The `init()` function was declared as `async` and was calling `await renderExtensionTemplateAsync()` during initialization. The SillyTavern extension loader expects `init()` to be **synchronous** (not async).

## Solution Applied

### 1. **Made init() Synchronous** ✅
```javascript
// BEFORE (Wrong)
export async function init() {
    const buttonHtml = await renderExtensionTemplateAsync('find-replace', 'button');
    ...
}

// AFTER (Correct)
export function init() {
    const buttonHtml = `<div id="find_replace_button" ...>...</div>`;
    ...
}
```

### 2. **Button HTML Created Inline** ✅
Instead of rendering `button.html` template during init, we now create the HTML directly as a template string. This matches how other extensions (Token Counter, etc.) do it.

### 3. **Removed Unused Imports** ✅
Removed `getContext` import which was unused and could cause issues.

### 4. **Added Defensive Checks** ✅
Added checks for global functions before using them:
```javascript
if (typeof toastr !== 'undefined') toastr.warning(...);
if (typeof printCharacters === 'function') printCharacters();
```

## Changes Made

**File: `index.js`**
- init() is now `function init()` not `async function init()`
- Button HTML created as inline template string
- Removed getContext import
- Added defensive typeof checks for toastr and printCharacters
- Simplified error handling

## Result

The extension should now:
- ✅ Load without "[object event]" error
-  ✅ Follow SillyTavern extension architecture
- ✅ Handle missing globals gracefully
- ✅ Work correctly when installed

## Testing

Try installing the extension again. The button should appear in the Extensions menu without errors.
