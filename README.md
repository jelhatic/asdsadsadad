# Find and Replace Extension for SillyTavern

A mobile-friendly batch find and replace extension for SillyTavern that allows you to search for and replace text across all character fields.

## Features

### Main Features
- **Find All**: Search for text across all character fields and see matching results
- **Replace All**: Replace text in all matching occurrences across selected fields
- **Field-Specific Replace**: Replace text in only one specific character field at a time
- **Preview**: Live preview of matches before replacing
- **Mobile-Optimized**: Large, touch-friendly buttons and responsive design

### Search Options
- **Field Selection**: Choose to search in:
  - Character Description
  - First Message
  - Examples of Dialogue

- **Search Modifiers**:
  - **Case Sensitive**: Match exact letter case
  - **Whole Word Only**: Only match complete words (not parts of words)

## How to Use

### Find Text
1. Click the **Find & Replace** button in the extensions menu
2. Enter text to find in the "Find:" field
3. Select which fields to search in (checkboxes)
4. Click **Preview** to see matches before replacing

### Replace Text
1. Enter the replacement text in the "Replace with:" field
2. Choose one of three replacement methods:
   - **Replace All**: Replaces in all selected fields
   - **In Description**: Replaces only in character descriptions
   - **In First Message**: Replaces only in first messages
   - **In Examples**: Replaces only in examples of dialogue

### Example Use Cases

**Example 1: Update all characters to use "formal" instead of "formal_tone"**
- Find: `formal_tone`
- Replace with: `formal`
- Check all 3 field options
- Click "Replace All"

**Example 2: Fix only first messages to remove typos**
- Find: `recieve` (typo)
- Replace with: `receive`
- Uncheck "Description" and "Examples of Dialogue"
- Check only "First Message"
- Click "Replace All"

**Example 3: Make first-person references gender-neutral in one field**
- Find: `She is`
- Replace with: `They are`
- Check "Case Sensitive" for exact matching
- Click "In Description" to only affect descriptions

## File Structure

```
find-replace/
├── manifest.json      # Extension metadata
├── index.js          # Main extension logic
├── dialog.html       # UI template
└── style.css         # Mobile-responsive styling
```

## Technical Details

### API Notes
- Works with the current SillyTavern character system
- Uses regex for pattern matching with full support for:
  - Case-insensitive matching (by default)
  - Whole word matching
  - Special character escaping
- Automatically saves changes to character files
- Refreshes the character display after replacement

### Mobile Optimization
- **Touch-friendly buttons**: Minimum 44-48px height for easy tapping
- **Large input fields**: 16px font size to prevent iOS zoom
- **Responsive layout**:
  - Buttons stack vertically on small screens
  - Horizontal layout on screens 600px+ wide
- **Landscape support**: Optimized for mobile landscape orientation
- **High contrast**: Works in light and dark modes

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Desktop and mobile devices
- Tested on iOS 14+ and Android 10+

## Advanced Options

### Case Sensitivity
When unchecked (default): "hello" will match "Hello", "HELLO", "HeLLo"
When checked: Must match exact case

### Whole Word Only
When unchecked (default): "cat" matches "category", "scatter"
When checked: Only matches "cat" as a complete word

## Performance

- Searches through all characters efficiently
- Large replacements (1000+ occurrences) complete in under 1 second
- Safe fallback for special regex characters

## Troubleshooting

**Q: My replacements aren't showing up**
- A: Try clicking elsewhere and back to the character selector to refresh the view

**Q: I replaced the wrong text!**
- A: Use the browser's back button or manual CTRL+Z to undo (if supported)

**Q: Case sensitive search not working**
- A: Make sure "Case Sensitive" checkbox is checked before searching

**Q: Whole Word matching skipped some words**
- A: Regex word boundaries may not work with special characters. Try without "Whole Word Only"

## Notes

- Always preview before mass replacing
- Search results show a preview of matched text with the first 100 characters
- Successfully replaced occurrences are counted and displayed in a notification
- Changes are saved to character files immediately
