import { renderExtensionTemplateAsync } from '../../extensions.js';
import { characters, save_character_utility, printCharacters } from '../../../script.js';
import { POPUP_TYPE, callGenericPopup } from '../../popup.js';

export function init() {
    // Create button HTML inline
    const buttonHtml = `
        <div id="find_replace_button" class="list-group-item flex-container flexGap5">
            <div class="fa-solid fa-search-plus extensionsMenuExtensionButton"></div>
            Find & Replace
        </div>`;

    const container = $('#find_replace_wand_container');

    if (container.length > 0) {
        container.append(buttonHtml);
        $('#find_replace_button').on('click', openFindReplaceDialog);
    } else {
        console.warn('Find and Replace: Container #find_replace_wand_container not found in wandMenu.html');
    }
}

async function openFindReplaceDialog() {
    try {
        const html = await renderExtensionTemplateAsync('find-replace', 'dialog');
        const dialog = $(html);

        // Event listeners for find and replace operations
        dialog.find('#fr_find_all').on('click', () => handleFindAll(dialog));
        dialog.find('#fr_replace_all').on('click', () => handleReplaceAll(dialog));
        dialog.find('#fr_preview').on('click', () => handlePreview(dialog));

        // Field-specific buttons
        dialog.find('#fr_replace_description').on('click', () => replaceInField(dialog, 'description'));
        dialog.find('#fr_replace_first_msg').on('click', () => replaceInField(dialog, 'first_message'));
        dialog.find('#fr_replace_examples').on('click', () => replaceInField(dialog, 'mes_example'));

        // Case sensitivity and whole word toggles
        dialog.find('#fr_case_sensitive, #fr_whole_word').on('change', () => handlePreview(dialog));

        callGenericPopup(dialog, POPUP_TYPE.TEXT, '', { wide: true, large: true, allowVerticalScrolling: true });
    } catch (error) {
        console.error('Find and Replace: Failed to open dialog:', error);
        if (typeof toastr !== 'undefined') {
            toastr.error('Failed to open Find & Replace dialog');
        }
    }
}

function handleFindAll(dialog) {
    const findText = dialog.find('#fr_find_input').val();
    if (!findText) {
        if (typeof toastr !== 'undefined') toastr.warning('Please enter text to find');
        return;
    }

    try {
        const caseSensitive = dialog.find('#fr_case_sensitive').is(':checked');
        const wholeWord = dialog.find('#fr_whole_word').is(':checked');
        const searchFields = getSelectedFields(dialog);

        const results = findInCharacters(findText, searchFields, caseSensitive, wholeWord);
        displayResults(dialog, results, findText);
        if (typeof toastr !== 'undefined') toastr.info(`Found ${results.length} matches`);
    } catch (error) {
        console.error('Find and Replace: Find failed:', error);
        if (typeof toastr !== 'undefined') toastr.error('Failed to search for text');
    }
}

function handleReplaceAll(dialog) {
    const findText = dialog.find('#fr_find_input').val();
    const replaceText = dialog.find('#fr_replace_input').val();

    if (!findText) {
        if (typeof toastr !== 'undefined') toastr.warning('Please enter text to find');
        return;
    }

    const caseSensitive = dialog.find('#fr_case_sensitive').is(':checked');
    const wholeWord = dialog.find('#fr_whole_word').is(':checked');
    const searchFields = getSelectedFields(dialog);

    try {
        const count = replaceInCharacters(findText, replaceText, searchFields, caseSensitive, wholeWord);
        if (typeof toastr !== 'undefined') toastr.success(`Replaced ${count} occurrences`);

        // Refresh character display
        if (typeof printCharacters === 'function') {
            printCharacters();
        }
        handlePreview(dialog); // Update preview
    } catch (error) {
        console.error('Find and Replace: Replace failed:', error);
        if (typeof toastr !== 'undefined') toastr.error('Failed to replace text');
    }
}

function handlePreview(dialog) {
    const findText = dialog.find('#fr_find_input').val();
    if (!findText) {
        dialog.find('#fr_preview_results').empty().append('<div class="fr-no-results">Enter search text and click Preview</div>');
        return;
    }

    try {
        const caseSensitive = dialog.find('#fr_case_sensitive').is(':checked');
        const wholeWord = dialog.find('#fr_whole_word').is(':checked');
        const searchFields = getSelectedFields(dialog);

        const results = findInCharacters(findText, searchFields, caseSensitive, wholeWord);
        displayResults(dialog, results, findText);
    } catch (error) {
        console.error('Find and Replace: Preview failed:', error);
        dialog.find('#fr_preview_results').html('<div class="fr-no-results">Error during preview</div>');
    }
}

function replaceInField(dialog, fieldName) {
    const findText = dialog.find('#fr_find_input').val();
    const replaceText = dialog.find('#fr_replace_input').val();

    if (!findText) {
        if (typeof toastr !== 'undefined') toastr.warning('Please enter text to find');
        return;
    }

    const caseSensitive = dialog.find('#fr_case_sensitive').is(':checked');
    const wholeWord = dialog.find('#fr_whole_word').is(':checked');

    try {
        const count = replaceInCharacters(findText, replaceText, [fieldName], caseSensitive, wholeWord);
        if (typeof toastr !== 'undefined') toastr.success(`Replaced ${count} occurrences in ${fieldName}`);
        if (typeof printCharacters === 'function') {
            printCharacters();
        }
        handlePreview(dialog); // Update preview
    } catch (error) {
        console.error(`Find and Replace: Failed to replace in ${fieldName}:`, error);
        if (typeof toastr !== 'undefined') toastr.error(`Failed to replace in ${fieldName}`);
    }
}

function getSelectedFields(dialog) {
    const fields = [];
    if (dialog.find('#fr_search_description').is(':checked')) fields.push('description');
    if (dialog.find('#fr_search_first_msg').is(':checked')) fields.push('first_message');
    if (dialog.find('#fr_search_examples').is(':checked')) fields.push('mes_example');

    return fields.length > 0 ? fields : ['description', 'first_message', 'mes_example'];
}

function findInCharacters(findText, fields, caseSensitive = false, wholeWord = false) {
    const results = [];
    const regex = createRegex(findText, caseSensitive, wholeWord);

    if (!Array.isArray(characters) || characters.length === 0) {
        console.warn('Find and Replace: No characters available');
        return results;
    }

    characters.forEach((char, charIndex) => {
        if (!char) return;

        fields.forEach(field => {
            let fieldValue = '';
            if (field === 'description') fieldValue = char.description || '';
            else if (field === 'first_message') fieldValue = char.first_message || '';
            else if (field === 'mes_example') fieldValue = char.mes_example || '';

            const matches = fieldValue.match(regex);
            if (matches) {
                results.push({
                    character: char.name || 'Unknown',
                    charIndex,
                    field,
                    matches: matches.length,
                    preview: fieldValue.substring(0, 100) + (fieldValue.length > 100 ? '...' : '')
                });
            }
        });
    });

    return results;
}

function replaceInCharacters(findText, replaceText, fields, caseSensitive = false, wholeWord = false) {
    const regex = createRegex(findText, caseSensitive, wholeWord, true);
    let totalReplaced = 0;

    if (!Array.isArray(characters) || characters.length === 0) {
        console.warn('Find and Replace: No characters available for replacement');
        return totalReplaced;
    }

    characters.forEach((char) => {
        if (!char) return;

        fields.forEach(field => {
            let original = '';
            if (field === 'description') original = char.description || '';
            else if (field === 'first_message') original = char.first_message || '';
            else if (field === 'mes_example') original = char.mes_example || '';

            if (!original) return; // Skip empty fields

            const newValue = original.replace(regex, replaceText);
            if (newValue !== original) {
                if (field === 'description') char.description = newValue;
                else if (field === 'first_message') char.first_message = newValue;
                else if (field === 'mes_example') char.mes_example = newValue;

                totalReplaced++;
                save_character_utility(char);
            }
        });
    });

    return totalReplaced;
}

function createRegex(findText, caseSensitive, wholeWord, global = false) {
    let pattern = findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    if (wholeWord) {
        pattern = `\\b${pattern}\\b`;
    }

    const flags = (caseSensitive ? '' : 'i') + (global ? 'g' : '');
    return new RegExp(pattern, flags);
}

function displayResults(dialog, results, findText) {
    const previewHtml = results.length > 0
        ? results.map(r => `
            <div class="fr-result-item">
                <strong>${escapeHtml(r.character)}</strong> - ${r.field}:
                <span class="fr-match-count">${r.matches} match(es)</span>
                <div class="fr-preview">${highlightMatches(r.preview, findText)}</div>
            </div>
        `).join('')
        : '<div class="fr-no-results">No matches found</div>';

    dialog.find('#fr_preview_results').html(previewHtml);
}

function highlightMatches(text, findText) {
    const regex = new RegExp(`(${findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return escapeHtml(text).replace(regex, '<mark>$1</mark>');
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
