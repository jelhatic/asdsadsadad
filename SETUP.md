# Setup Instructions

## Step 1: Add Container to wandMenu.html

The Find and Replace extension requires a container to be added to the wand menu. You need to edit:

```
/public/scripts/templates/wandMenu.html
```

Add this line anywhere inside the `<div id="extensionsMenu">` container:

```html
<div id="find_replace_wand_container" class="extension_container"></div>
```

Example of the file after editing:

```html
<div id="extensionsMenu" class="options-content" style="display: none;">
    <div id="data_bank_wand_container" class="extension_container"></div>
    <div id="attach_file_wand_container" class="extension_container"></div>
    <div id="sd_wand_container" class="extension_container"></div>
    <!-- ... other containers ... -->
    <div id="find_replace_wand_container" class="extension_container"></div>
</div>
```

## Step 2: Install the Extension

Once the container is added, the extension will be automatically loaded by SillyTavern.

## Features

- **Find All**: Search for text across all character fields
- **Replace All**: Replace in all selected fields
- **Per-Field Replace**: Replace in specific character fields (Description, First Message, or Examples)
- **Live Preview**: See matches before replacing
- **Search Options**: Case sensitivity and whole word matching
- **Mobile-Friendly**: Touch-optimized buttons and responsive design

## Usage

1. Click the **Find & Replace** button in the Extensions menu
2. Enter text to find
3. (Optional) Enter replacement text
4. (Optional) Select search options
5. Click **Preview** to see results
6. Click your desired replace button

## Files

- `index.js` - Main extension logic
- `button.html` - Button template
- `dialog.html` - Dialog UI template
- `style.css` - Responsive styling
- `manifest.json` - Extension metadata
