/* =====================================
   oneFaMiLe - MEMORIES FRONTEND
===================================== */


function memoryStyleOnce() {
    if (document.getElementById('memoryPageStyles')) return;

    const style = document.createElement('style');
    style.id = 'memoryPageStyles';

    style.textContent = `
        .memory-page {
            max-width: 1100px;
    
            margin: 0 auto;
        }
        .memory-page .expense-panel {
            padding: 12px;
            background: #f0f7ff;
            border: 1px solid #c4d4ff;
            border-radius: 14px;
            box-sizing: border-box;
        }

       .memory-page .memory-fields-grid {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
gap: 7px 10px !important;
align-items: stretch !important;
}

.memory-page .memory-fields-grid > .expense-field {
    min-width: 0 !important;
    width: 100% !important;
    box-sizing: border-box !important;
}
.memory-page #memoryDescription {
    grid-column: 1 / -1 !important;
}
        .memory-page .expense-field {
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 5px !important;
        }

        .memory-page .expense-label {
            font-weight: 400 !important;
            color: #2d5274;
            display: block;
            white-space: normal;
            margin: 0 !important;
            padding: 0 !important;
            line-height: 1.15 !important;
        }

        .memory-page .expense-field input,
        .memory-page .expense-field select,
        .memory-page .expense-field textarea {
            width: 100%;
            min-width: 0;
            max-width: 100%;
            height: 36px !important;
            min-height: 36px !important;
            max-height: 36px !important;
            padding: 6px 9px !important;
            box-sizing: border-box;
            border: 1px solid #9bb9d4;
            border-radius: 8px;
            background: #fff;
            color: #222;
            font: inherit;
        }
.memory-page #memoryDescription {
    height: 36px !important;
    min-height: 36px !important;
    max-height: 36px !important;
    resize: vertical;
}
       .memory-page .expense-field input[type="file"] {
    width: 100% !important;
    font-size: 0 !important;
    border: 1px solid #9bb9d4 !important;
    background: #fff !important;
    padding: 4px 8px !important;
    height: 36px !important;
    min-height: 36px !important;
    border-radius: 8px !important;
    box-sizing: border-box !important;
}

.memory-page .expense-field input[type="file"]::file-selector-button {
    font-size: 13px !important;
    padding: 0 !important;
    margin-right: 8px !important;
    border: none !important;
    background: transparent !important;
    color: #245b91 !important;
    cursor: pointer;
}

.memory-page .expense-field input[type="file"]::file-selector-button {
    font-size: 13px !important;
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
    color: #245b91 !important;
    cursor: pointer;
}

        .memory-page .expense-field small {
            font-size: 11px;
            color: #52677b;
            line-height: 1.25;
        }
        .memory-page .memory-priority-privacy-row {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 10px !important;
    width: 100% !important;
    margin-top: 5px !important;
    margin-bottom: 0 !important;
    box-sizing: border-box !important;
}
.memory-page .memory-priority-privacy-row .expense-field {
    min-width: 0 !important;
    width: 100% !important;
    gap: 0 !important;
    align-items: stretch !important;
}
.memory-page .memory-priority-privacy-row .expense-label {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    text-align: left !important;
    font-weight: 400 !important;
}
        .memory-page.memory-form-view > .expense-title {
            margin-top: -70px !important;
            margin-bottom: 6px !important;
            padding-top: 0 !important;
            position: relative !important;
            z-index: 1 !important;
        }

        .memory-page.memory-form-view #memoryForm {
            padding-bottom: 30px !important;
        }

       
        .memory-page.memory-form-view #memoryForm .expense-actions {
            position: fixed !important;
            left: 50% !important;
            bottom: calc(env(safe-area-inset-bottom, 0px) + 8px) !important;
            transform: translateX(-50%) !important;
            width: calc(100% - 24px) !important;
            max-width: 1076px !important;
            margin: 0 !important;
            padding: 8px !important;
            background: rgba(240,247,255,.97) !important;
            border: 1px solid #c4d4ff !important;
            border-radius: 14px !important;
            box-shadow: 0 -3px 12px rgba(45,82,116,.12) !important;
            z-index: 99999 !important;
            display: grid !important;
grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
align-items: stretch !important;
            gap: 8px !important;
        }

        .memory-page.memory-form-view #memoryForm .expense-actions > button {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            width: 100% !important;
            min-width: 0 !important;
            max-width: 100% !important;
            height: 40px !important;
            margin: 0 !important;
            padding: 10px 3px !important;
            white-space: nowrap !important;
            box-sizing: border-box !important;
        }
.memory-page.memory-form-view #memoryForm .expense-actions > button.expense-secondary {
    background: transparent !important;
    background-color: transparent !important;
    border: 1px solid #4a90d9 !important;
    color: #2d5274 !important;
    box-shadow: none !important;
}
   .memory-page .memory-photo-slots {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    grid-auto-rows: 36px;
    gap: 5px;
    margin: 0 !important;
    padding: 4px;
    height: 36px !important;
    border: 1px solid #9bb9d4;
    border-radius: 8px;
    background: #fff;
    box-sizing: border-box;
    align-items: stretch;
}

.memory-page .memory-photo-field input[type="file"] {
    display: none !important;
}

.memory-page .memory-photo-slot {
    position: relative;
    width: 100% !important;
    height: 26px !important;
    min-height: 26px !important;
    max-height: 26px !important;
    aspect-ratio: auto !important;
    min-width: 0 !important;
    border: 1px dashed #7fa6cc;
    border-radius: 7px;
    background: #fff;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-sizing: border-box;
}


.memory-page .memory-photo-slot img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.memory-page .memory-photo-slot .memory-photo-add {
    color: #245b91;
    font-size: 18px;
    font-weight: normal;
}
/* VIDEO 3 EQUAL RECTANGULAR BOXES */

.memory-page .memory-video-field input[type="file"] {
    display: none !important;
}
.memory-page .memory-coming-soon {
    display: inline-block;
    margin-left: 6px;
    padding: 2px 6px;
    border-radius: 5px;
    background: #e8f0e8;
    color: #2e8b57;
    font-size: 10px;
    font-weight: 600;
    vertical-align: middle;
}
.memory-page .memory-video-slots {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 5px;
    margin: 0 !important;
    padding: 4px;
    height: 36px !important;
    min-height: 36px !important;
    max-height: 36px !important;
    border: 1px solid #9bb9d4;
    border-radius: 8px;
    background: #fff;
    box-sizing: border-box;
    align-items: stretch;
}

.memory-page .memory-video-slot {
    position: relative;
    width: 100%;
    height: 26px !important;
    min-height: 26px !important;
    max-height: 26px !important;
    aspect-ratio: auto !important;
    min-width: 0;
    border: 1px dashed #7fa6cc;
    border-radius: 7px;
    background: #fff;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-sizing: border-box;
}
.memory-page .memory-video-slot video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.memory-page .memory-video-slot:has(video) {
    background: #dff3e3 !important;
    border: 2px solid #2e8b57 !important;
}



.memory-page .memory-video-remove {
    background: #d93025 !important;
    color: #fff !important;
}


/* VOICE MESSAGE - FOUR EQUAL BOXES */

.memory-page .memory-voice-field input[type="file"] {
    display: none !important;
}

.memory-page .memory-voice-slots {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 5px;
    margin: 0 !important;
    padding: 4px;
    height: 36px !important;
    min-height: 36px !important;
    max-height: 36px !important;
    border: 1px solid #9bb9d4;
    border-radius: 8px;
    background: #fff;
    box-sizing: border-box;
    align-items: stretch;
}

.memory-page .memory-voice-slot {
    position: relative;
    width: 100%;
    height: 26px !important;
    min-height: 26px !important;
    max-height: 26px !important;
    aspect-ratio: auto !important;
    min-width: 0;
    border: 1px dashed #9bb9d4;
    border-radius: 7px;
    background: transparent;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-sizing: border-box;
}
.memory-page .memory-voice-slot audio {
    width: 100%;
    max-width: 100%;
    height: 22px !important;
    min-height: 22px !important;
    display: block;
    object-fit: contain;
}
.memory-page .memory-voice-slot:has(audio) {
    background: #dff3e3 !important;
    border: 2px solid #2e8b57 !important;
}


/* FOURTH BOX - RECORDING */
.memory-page .memory-voice-slot:nth-child(4) {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}
/* RECORD BUTTON */
.memory-page .memory-record-button {
    display: grid !important;
    grid-template-columns: auto auto !important;
    grid-template-rows: auto auto !important;
    align-content: center !important;
    justify-content: center !important;
    align-items: center !important;
    gap: 0px 4px !important;
    width: 100% !important;
    height: 100% !important;
        background: transparent !important;
    border: none !important;
}

/* MICROPHONE */
.memory-page .memory-record-button .memory-mic-icon {
    grid-column: 1 / 3;
    justify-self: center;
    transform: translateX(8px);
}

/* GREEN SQUARE */
.memory-page .memory-record-stop-square {
    grid-column: 1;
    grid-row: 1;
    justify-self: end;
    color: #176b36 !important;
    font-size: 18px !important;
}

/* TIMER BELOW */
.memory-page .memory-record-timer {
    grid-column: 1 / 3;
    grid-row: 2;
    justify-self: center;
position: relative !important;
top: -2px !important;
transform: none !important;
    color: #176b36 !important;
    font-size: 13px !important;
    font-weight: 700 !important;
}

/* STOP BESIDE GREEN SQUARE */
.memory-page .memory-record-label {
    grid-column: 2;
    grid-row: 1;
    justify-self: start;
    color: #52677b !important;
    font-size: 10px !important;
}


/* MOBILE RECORD BUTTON SIZE AND CENTER */

@media (max-width: 600px) {
    .memory-page .memory-record-button {
        width: 100% !important;
        height: 100% !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 16px !important;
        line-height: 1 !important;
        padding: 0 !important;
        margin: 0 !important;
        text-align: center !important;
    }

    .memory-page .memory-record-button small {
        font-size: 6px !important;
        margin-top: 0px;
    }
}
/* DESKTOP MICROPHONE SIZE */
.memory-page .memory-mic-icon {
    width: 26px !important;
    height: 26px !important;
    stroke-width: 1.5 !important;
}
@media (max-width: 600px) {
    .memory-page .memory-mic-icon {
    width: 25px !important;
    height: 25px !important;
    stroke-width: 1.3 !important;
    display: block;
    margin: 0 auto;
}
}
.memory-page .memory-photo-remove {
    position: absolute;
    top: 2px;
    right: 2px;
    width: 19px !important;
    min-width: 19px !important;
    max-width: 19px !important;
    height: 19px !important;
    min-height: 19px !important;
    max-height: 19px !important;
    padding: 0 !important;
    margin: 0 !important;
    border: none;
    border-radius: 50%;
    background: #d93025;
    color: white;
    font-size: 15px;
    line-height: 19px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
}
.memory-page .memory-photo-slot:has(img) {
    background: #dff3e3 !important;
    border: 2px solid #2e8b57 !important;
}

.memory-page .memory-photo-remove {
    background: #d93025 !important;
    color: #ffffff !important;
}
.memory-delete-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000000;
}

.memory-delete-box {
    width: calc(100% - 40px);
    max-width: 320px;
    padding: 20px;
    background: #fff;
border: 2px solid #17365D !important;
color: #1E5AA8 !important;
border-radius: 14px;
    box-shadow: 0 5px 25px rgba(0,0,0,0.2);
    text-align: center;
}

/* FAMILY GROUPS POPUP DESIGN */
.memory-family-groups-box {
    width: calc(100% - 36px) !important;
    max-width: 420px !important;
    max-height: 70vh !important;
    overflow-y: auto !important;
    box-sizing: border-box !important;
    padding: 20px !important;
}
/* FAVOURITE LIST POPUP DESIGN */
.memory-favourite-popup {
    width: calc(100% - 36px) !important;
    max-width: 420px !important;
    max-height: 75vh !important;
    overflow-y: auto !important;
    box-sizing: border-box !important;
    padding: 18px !important;
    text-align: left !important;
}
.memory-trusted-members-popup {
    height: min(560px, 75vh) !important;
    min-height: min(560px, 75vh) !important;
    max-height: min(560px, 75vh) !important;
    display: flex !important;
    flex-direction: column !important;
    overflow: hidden !important;
}
.memory-favourite-popup h3 {
    text-align: center !important;
    margin-bottom: 14px !important;
}

.memory-favourite-items {
    max-height: 55vh;
    overflow-y: auto;
}

.memory-favourite-popup .memory-favourite-close-btn {
    display: block !important;
    margin: 14px auto 0 !important;
    background: #2196f3 !important;
    background-color: #2196f3 !important;
    color: white !important;
    border: none !important;
    border-radius: 7px !important;
    padding: 7px 20px !important;
    width: auto !important;
    min-width: 85px !important;
    height: 34px !important;
    min-height: 34px !important;
    font-size: 14px !important;
    font-weight: 600 !important;
    cursor: pointer !important;
}
.memory-family-groups-box h3 {
    font-size: 20px !important;
    margin-bottom: 16px !important;
}

.memory-family-groups-box .memory-share-group {
    display: block !important;
    margin: 8px 0 !important;
    padding: 10px 12px !important;
    border: 1px solid #d8e3f4 !important;
    border-radius: 9px !important;
    background: #f8fbff !important;
    text-align: left !important;
}

.memory-family-groups-box .memory-share-group-title {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    font-size: 15px !important;
    font-weight: 600 !important;
}

.memory-family-groups-box .memory-share-group-title input {
    width: 19px !important;
    height: 19px !important;
    flex: 0 0 19px !important;
    margin: 0 !important;
}

.memory-family-groups-box .memory-delete-confirm {
    margin-top: 14px !important;
    padding: 9px 28px !important;
    border-radius: 7px !important;
    background: #2d5274 !important;
    border-color: #2d5274 !important;
}
.memory-delete-box h3 {
    margin: 0 0 10px;
    color: #17365D !important;
}

.memory-delete-box p {
    margin: 0 0 18px;
    color: #1E5AA8 !important;
}
.memory-delete-actions {
    display: flex;
    gap: 10px;
    justify-content: center;
}

.memory-delete-actions button {
    flex: 1;
    padding: 10px;
    border-radius: 8px;
    cursor: pointer;
}

.memory-delete-cancel {
    background: #fff;
    border: 1px solid #4a90d9;
    color: #2d5274;
}

.memory-delete-confirm {
    background: #d93025;
    border: 1px solid #d93025;
    color: #fff;
}
.memory-success-overlay .memory-delete-box {
    border-color: #2e8b57 !important;
}

.memory-success-overlay .memory-delete-box h3 {
    color: #2e8b57 !important;
}

.memory-success-overlay .memory-delete-confirm {
    background: #2e8b57 !important;
    border-color: #2e8b57 !important;
}
@media (max-width: 600px) {
    .memory-page .memory-photo-slots {
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 5px;
    }
}
        @media (max-width: 600px) {
            .memory-page .memory-fields-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            }
        }
 /* Memory Count and Clear Button */
.memory-page .memory-count-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-top: 0 !important;
    padding-top: 0 !important;
    line-height: 1.1;
}
.memory-page .memory-count-row small {
    font-size: 11px;
    color: #666;
}
/* Description Clear button - fixed space */
.memory-page .memory-description-field .memory-count-row {
    position: relative !important;
    display: block !important;
    width: 100% !important;
    height: 16px !important;
    min-height: 16px !important;
    max-height: 16px !important;
    margin: 0 !important;
    padding: 0 !important;
    box-sizing: border-box !important;
}

.memory-page #clearMemoryDescription {
    position: absolute !important;
    right: 0 !important;
    top: 0 !important;
    margin: 0 !important;
    height: 20px !important;
}
.memory-page .memory-clear-btn {
    border: none !important;
    background: transparent !important;
    color: #e53935 !important;
    font-size: 11px !important;
    font-weight: 600;
    padding: 2px 5px !important;
    cursor: pointer !important;
}
/* PHOTO PLUS - NORMAL FONT */
.memory-page .memory-photo-slot .memory-photo-add {
    font-weight: 400 !important;
    font-family: Arial, sans-serif !important;
    -webkit-text-stroke: 0 !important;
}
.memory-page .memory-description-field {
    grid-column: 1 / -1 !important;
}

.memory-page .memory-description-header {
    display: grid !important;
    grid-template-columns: 1fr 1fr 1fr !important;
    align-items: center !important;
    gap: 4px !important;
    width: 100% !important;
}

.memory-page .memory-description-header > .expense-label {
    text-align: left !important;
    font-size: 14px !important;
    white-space: nowrap !important;
}

.memory-page .memory-language-group:first-child {
    justify-content: center !important;
}

.memory-page .memory-language-group:last-child {
    justify-content: flex-end !important;
}

.memory-page .memory-speech-controls {
    display: contents !important;
}
.memory-page .memory-language-group {
    display: flex;
    align-items: center;
    gap: 3px;
    white-space: nowrap;
}

.memory-page .memory-language-group select {
    width: auto !important;
    height: auto !important;
    min-height: 0 !important;
    max-height: none !important;
    padding: 0 !important;
    border: none !important;
    outline: none !important;
    background: transparent !important;
    appearance: none !important;
    -webkit-appearance: none !important;
font-size: 12px !important;
font-weight: 400 !important;
color: #2d5274 !important;
}
.memory-page .memory-description-input-wrap {
    position: relative;
    width: 100%;
}

.memory-page .memory-description-input-wrap textarea {
    width: 100% !important;
    height: 36px !important;
    min-height: 36px !important;
    max-height: 36px !important;
    padding-right: 42px !important;
    box-sizing: border-box !important;
}

.memory-page .memory-description-mic {
    position: absolute;
    right: 8px;
        top: 50%;
    transform: translateY(-50%);
    width: 30px !important;
    min-width: 30px !important;
    max-width: 30px !important;
    height: 30px !important;
    min-height: 30px !important;
    max-height: 30px !important;
    padding: 0 !important;
    border: none !important;
    background: transparent !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    cursor: pointer;
}

.memory-page .memory-sharing-line {
    display: block !important;
    width: 100% !important;
    margin-top: 3px !important;
    padding: 5px 7px;
    border: 1px solid #c4d4ff;
    border-radius: 9px;
    background: #ffffff;
    box-sizing: border-box;
}
.memory-page .memory-share-heading {
    display:flex;
    justify-content:space-between;
    align-items:center;
    font-size:12px;
    font-weight:600;
    color:#52677b;
margin-top: 5px;
margin-bottom: 5px;
}
.memory-page .memory-share-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 0px;
    border-bottom: 1px solid #d8e3f4;

    padding-top: 3px;
    padding-bottom: 6px;
}

.memory-page .memory-share-top a {
    color: #52677b;
    text-decoration: none;
    font-size: 12px;
    font-weight: 600;
}

.memory-page .memory-share-options {
    margin:3px 0 !important;
    gap:14px;
}
.memory-page .memory-share-toggle { display:flex; align-items:center; gap:8px; font-size:14px; color:#2d5274; font-weight:600; }
.memory-page .memory-share-toggle input { width:18px !important; height:18px !important; min-height:18px !important; margin:0 !important; }
.memory-page .memory-share-picker { margin-top:10px; padding-top:8px; border-top:1px solid #d8e3f4; }
.memory-page #addMemoryFavouriteBtn {    display: inline-flex !important;    align-items: center !important;    justify-content: center !important;    padding: 9px 16px !important;    margin-top: 10px !important;
    background: #2d5274 !important;    color: #ffffff !important;    border: 1px solid #2d5274 !important;    border-radius: 7px !important;    font-weight: 600 !important;    cursor: pointer !important;}
.memory-page .memory-share-options {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: nowrap;
    margin: 8px 0;
}
.memory-page .memory-share-title {
    font-size: 12px;
    font-weight: 600;
    color: #52677b;
    white-space: nowrap;
    flex-shrink: 0;
}
.memory-page .memory-share-options label {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    white-space: nowrap;
    font-size: 11px;
    font-weight: 400;
    color: #2d5274;
    cursor: pointer;
}

.memory-page .memory-share-options input[type="radio"] {
    width: 16px !important;
    height: 16px !important;
    min-height: 16px !important;
    margin: 0 !important;
    cursor: pointer;
}
.memory-page .memory-share-help { font-size:12px; color:#52677b; margin-bottom:8px; }
.memory-page .memory-share-group { border:1px solid #d8e3f4; border-radius:8px; padding:8px; margin:7px 0; background:#fff; }
.memory-page .memory-share-group-title { display:flex; align-items:center; gap:8px; font-weight:600; color:#2d5274; }
.memory-page .memory-share-members { margin:8px 0 0 24px; display:grid; gap:6px; }
.memory-page .memory-share-members[hidden] {    display: none !important;}
.memory-page .memory-share-member { display:flex; align-items:center; gap:7px; font-size:13px; }
.memory-page .memory-share-member input, .memory-page .memory-share-group-title input { width:16px !important; height:16px !important; min-height:16px !important; margin:0 !important; }
/* COMMON BUTTON PRESSED EFFECT */

.memory-page button,
.memory-delete-overlay button {
    transition: transform 0.08s ease,
                filter 0.08s ease,
                box-shadow 0.08s ease !important;
    -webkit-tap-highlight-color: transparent;
}

.memory-page button:not(:disabled):active,
.memory-delete-overlay button:not(:disabled):active {
    transform: scale(0.96) !important;
    filter: brightness(0.82) !important;
    box-shadow: inset 0 2px 5px rgba(0,0,0,0.18) !important;
}
.memory-page .memory-mandatory-note {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: nowrap;
    white-space: nowrap;
    gap: 4px;
    width: 100%;
    box-sizing: border-box;
    font-size: clamp(8px, 2.5vw, 11px);
    line-height: 1.3;
    margin: 6px 0 10px;
}

.memory-page .mandatory-red {
    color: red;
    font-weight: 700;
}

.memory-page .mandatory-green {
    color: #2e8b57;
    font-weight: 700;
    margin-left: 5px;
}
    `;


    document.head.appendChild(style);
}


function openAddMemoryScreen() {
   memoryStyleOnce();
    showPage(`
        <div class="expense-page memory-page">
            <h2 class="expense-title">Add Memory</h2>

            <div class="expense-panel">
                <form id="memoryForm" class="expense-form" autocomplete="off">

            
<div class="expense-filter-grid memory-fields-grid">

    <!-- Row 1 -->
    <div class="expense-field">
        <label class="expense-label">Title *</label>
        <input type="text" id="memoryTitle"
            placeholder="Memory title" required>
    </div>

    <div class="expense-field">
        <label class="expense-label">Memory Date *</label>
        <input type="date" id="memoryDate" required>
    </div>

    <!-- Row 2 -->
    <div class="expense-field">
        <label class="expense-label">Memory Type *</label>
        <select id="memoryType" required>
   <option>Text</option>
<option selected>Photo</option>
<option>Video</option>
<option>Voice</option>
<option>Mixed</option>
</select>
</div>

    <div class="expense-field">
      <label class="expense-label">Category *</label>
<select id="memoryCategory" required>
            <option selected>Family</option>
            <option>Childhood</option>
            <option>Birthdays</option>
            <option>Festivals</option>
            <option>Functions</option>
            <option>Education</option>
            <option>Trips</option>
            <option>Achievements</option>
            <option>Others</option>
        </select>
    </div>

    <!-- Row 3 -->
    <div class="expense-field">
        <label class="expense-label">Memory Place</label>
        <input type="text" id="memoryPlace"
            placeholder="Enter place">
    </div>

    <div class="expense-field memory-photo-field">
<label class="expense-label">
    Photos (Max 2) <span class="mandatory-green">★</span>
</label>
<input type="file" id="memoryPhotos"
            accept="image/*" multiple hidden>
        <div id="memoryPhotoSlots" class="memory-photo-slots"></div>
        <div class="memory-count-row">
            <small id="memoryPhotosCount">0 photos selected</small>
            <button type="button" class="memory-clear-btn"
                id="clearMemoryPhotos">Clear</button>
        </div>
    </div>

    <!-- Row 4 -->
    <div class="expense-field memory-video-field">
    <label class="expense-label">
    Videos <span class="mandatory-green">★</span>
    <span class="memory-coming-soon">Coming Soon</span>
</label>
    <input type="file" id="memoryVideos"
        accept="video/*" hidden disabled>

        <div id="memoryVideoSlots" class="memory-video-slots"
            style="pointer-events:none; opacity:0.4; cursor:not-allowed;"></div>
        <div class="memory-count-row" style="display:none;">
            <small id="memoryVideosCount">0 videos selected</small>
            <button type="button" class="memory-clear-btn"
                id="clearMemoryVideos" disabled>Clear</button>
        </div>
    </div>

    <div class="expense-field memory-voice-field">
<label class="expense-label">
    Voice Messages (Max 1) <span class="mandatory-green">★</span>
</label>
<input type="file" id="memoryVoice"
            accept="audio/*" hidden>
        <div id="memoryVoiceSlots" class="memory-voice-slots"></div>
        <div class="memory-count-row">
            <small id="memoryVoiceCount">0 voice selected</small>
            <button type="button" class="memory-clear-btn"
id="clearMemoryVoices" style="display:none;">Clear</button>
</div>
    </div>

   <!-- Row 5: Description -->
<div class="expense-field memory-description-field">
    <div class="memory-description-header">
<label class="expense-label">
    Description <span class="mandatory-green">★</span>
</label>
        <div class="memory-speech-controls">

            <div class="memory-language-group">
<label class="expense-label">Speaking</label>
<select id="memorySpeechInputLang">
                    <option value="te-IN" selected>తెలుగు</option>
                    <option value="en-IN">English</option>
                    <option value="hi-IN">हिन्दी</option>
                    <option value="kn-IN">ಕನ್ನಡ</option>
                    <option value="ta-IN">தமிழ்</option>
                    <option value="ml-IN">മലയാളം</option>
                </select>
            </div>

            <div class="memory-language-group">
<label class="expense-label">Text</label>
<select id="memorySpeechOutputLang">
                    <option value="te">తెలుగు</option>
                    <option value="en" selected>English</option>
                    <option value="hi">हिन्दी</option>
                    <option value="kn">ಕನ್ನಡ</option>
                    <option value="ta">தமிழ்</option>
                    <option value="ml">മലയാളം</option>
                </select>
            </div>

        </div>
    </div>

    <div class="memory-description-input-wrap">

        <textarea id="memoryDescription" rows="3"
            maxlength="500"
            placeholder="About Memory"></textarea>

        <button type="button" id="memorySpeechBtn"
            class="memory-description-mic">

            <svg class="memory-mic-icon" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor"
                 stroke-width="1.4" stroke-linecap="round"
                 stroke-linejoin="round">
                <rect x="9" y="2" width="6" height="12" rx="3"/>
                <path d="M5 10a7 7 0 0 0 14 0"/>
                <path d="M12 17v5"/>
                <path d="M8 22h8"/>
            </svg>

        </button>
    </div>

    <div class="memory-count-row">
        <small></small>
        <button type="button" class="memory-clear-btn"
            id="clearMemoryDescription" style="display:none;">Clear</button>
    </div>

</div>

                    </div>

                 <div class="memory-sharing-line">
               <div class="memory-share-top">
    <a href="#" id="memoryFamilyGroupsBtn">
        My Family Groups
    </a>

    <a href="#" id="memoryFavouriteListsBtn">
        My Favourite List
    </a>
</div>


<div class="memory-share-options">
    <span class="memory-share-title">Visible To : </span>

    <label>
        <input type="radio" name="memoryShareType"
               value="group" id="memoryShareGroup">
        My Groups
    </label>

    <label>
        <input type="radio" name="memoryShareType"
               value="favourites" id="memoryShareFavourites">
        Favourites
    </label>

    <label>
        <input type="radio" name="memoryShareType"
               value="" id="memoryShareNone" checked>
        None
    </label>
</div>

    <div id="memorySharePicker" class="memory-share-picker" hidden>
    <div id="memoryShareGroups"></div>
</div>

<div id="memoryFavouritesPanel" class="memory-share-picker" hidden>
    <div class="memory-share-help">Favourite Members</div>

    <div id="memoryFavouriteList"></div>

   
</div>
</div>

                    <div class="memory-priority-privacy-row">
    <div class="expense-field">
        <label class="expense-label" for="memoryPriority">Priority</label>
        <select id="memoryPriority">
            <option value="Low" selected>Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
        </select>
    </div>
    <div class="expense-field">
        <label class="expense-label" for="memoryPrivacy">Privacy</label>
        <select id="memoryPrivacy">
            <option value="Normal" selected>Normal</option>
            <option value="Sensitive">Sensitive</option>
        </select>
    </div>
</div>
<div class="memory-mandatory-note">
    <span class="mandatory-red">*</span> All fields are mandatory
    <span class="mandatory-green">★</span> Select at least one field
</div>

                   <div class="expense-actions">
    <button type="button" class="expense-primary"
        id="memorySaveBtn" disabled>Save</button>

    <button type="reset" class="expense-secondary">
        Reset
    </button>

    <button type="button" class="expense-secondary"
        id="memoryBackBtn">← Back</button>

    <button type="button" class="expense-secondary"
        id="memoryHomeBtn">⌂ Home</button>
</div>
                </form>
            </div>
        </div>
    `);
const memoryDateInput = document.getElementById('memoryDate');

const today = new Date();
const localToday =
    today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');

memoryDateInput.max = localToday;
   memoryDateInput.value = localToday;
    document.querySelector('.memory-page')
        ?.classList.add('memory-form-view');

    document.getElementById("memoryBackBtn").onclick = () => {
        memoriesBtn.click();
    };
   document.getElementById('memoryHomeBtn').onclick = () => {
    if (typeof showHome === 'function') {
        showHome();
    }
};
   const shareTypeOptions = document.querySelectorAll('input[name="memoryShareType"]');
const sharePicker = document.getElementById('memorySharePicker');
const shareGroupsContainer = document.getElementById('memoryShareGroups');
const memoryPrivacySelect = document.getElementById('memoryPrivacy');
const favouritesPanel = document.getElementById('memoryFavouritesPanel');
const favouriteList = document.getElementById('memoryFavouriteList');
  const MEMORY_API =
    "https://script.google.com/macros/s/AKfycbzYblwgxrGFDF2MKhiWLvrlSLdJTIgQoplD0Z2-A_tLmwrdUPWsTqzOF9-txnug4DFLpg/exec";
  
// INITIALIZE FAVOURITE SESSION
const memoryCacheSessionToken =
    sessionStorage.getItem('sessionToken') || '';

if (
    window.memoryFavouritesCacheToken !== memoryCacheSessionToken
) {
    window.invalidateTrustedMemoryCache();
    window.memoryFavouritesCacheToken = memoryCacheSessionToken;
}

   // MY FAVOURITE LIST WINDOW



document.getElementById('memoryFavouriteListsBtn')
    .addEventListener('click', async function(event) {

    event.preventDefault();
if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !shareGroupsContainer.isConnected ||
    !event.currentTarget.isConnected
) {
    return;
}
    const token = sessionStorage.getItem('sessionToken') || '';

    if (!token) {
        showMemoryMessage('Login Required', 'Please login again.');
        return;
    }
if (
    document.getElementById('memoryFavouriteSelectionOverlay')
) {
    return;
}

window.invalidateTrustedMemoryCache();

window.memoryFavouritesCacheToken = token;

selectedFavouriteMembers = {};
selectedFavouriteListIds.clear();
selectedTrustedGroupIDs.clear();

const popupCacheVersion =
    window.memoryFavouritesCacheVersion;
    // Open window immediately
    const overlay = document.createElement('div');
    overlay.className = 'memory-delete-overlay';
       overlay.id = 'memoryFavouriteSelectionOverlay';

    const box = document.createElement('div');
box.className = 'memory-delete-box memory-favourite-popup';
    const heading = document.createElement('h3');
    heading.textContent = 'My Favourites';

    const itemsBox = document.createElement('div');
    itemsBox.className = 'memory-favourite-items';
    itemsBox.textContent = 'Loading...';

    const closeBtn = document.createElement('button');
   closeBtn.type = 'button';
closeBtn.className = 'memory-favourite-close-btn';
closeBtn.textContent = 'Close';
    closeBtn.onclick = () => overlay.remove();

    box.append(heading, itemsBox, closeBtn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

     function refreshFavouriteListsAfterChange() {

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token
    ) {
        return;
    }

    const shouldReopen =
        overlay.isConnected &&
        shareGroupsContainer.isConnected;

    window.invalidateTrustedMemoryCache();

    selectedFavouriteMembers = {};
    selectedFavouriteListIds.clear();
    selectedTrustedGroupIDs.clear();

    if (shouldReopen) {
        document.getElementById(
            'memoryFavouriteListsBtn'
        )?.click();
    }
}  
// ALWAYS FETCH FRESH FAVOURITE LISTS

try {

    const params = new URLSearchParams({
        action: 'getMemoryFavourites',
        sessionToken: token
    });

    const response = await fetch(MEMORY_API, {
        method: 'POST',
        headers: {
            'Content-Type':
                'application/x-www-form-urlencoded'
        },
        body: params,
        cache: 'no-store'
    });

    const result = await response.json();

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        window.memoryFavouritesCacheVersion !== popupCacheVersion ||
        !overlay.isConnected ||
        !shareGroupsContainer.isConnected
    ) {
        overlay.remove();
        return;
    }

    if (await window.handleExpiredSession(result, token)) {
        overlay.remove();
        return;
    }

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        window.memoryFavouritesCacheVersion !== popupCacheVersion ||
        !overlay.isConnected ||
        !shareGroupsContainer.isConnected
    ) {
        overlay.remove();
        return;
    }

    if (
        result.status !== 'success' ||
        !Array.isArray(result.lists)
    ) {
        throw new Error(
            result.message ||
            'Favourite Lists loading failed.'
        );
    }

    const lists = result.lists;

    window.memoryFavouritesDataCache = lists;
    if (
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token ||
    window.memoryFavouritesCacheVersion !== popupCacheVersion
) {
    overlay.remove();
    return;
}

if (
    !overlay.isConnected ||
    !shareGroupsContainer.isConnected
) {
    overlay.remove();
    return;
}selectedFavouriteCacheVersion = popupCacheVersion;
    itemsBox.innerHTML = '';      
let openFavouriteMenu = null;
       let openFavouriteMembers = null;
       lists.forEach(item => {
    const row = document.createElement('div');
          row.classList.add('memory-favourite-list-row');
   row.style.cssText =
    'display:flex; align-items:center; gap:10px; width:100%; box-sizing:border-box; padding:8px; margin:6px 0;';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
const isPrivateTrustedList =
    Number(item.sortOrder) === 2;
// PRIVATE TRUSTED MEMBERS:
// NAME CLICK - READ ONLY MEMBERS VIEW
// CHECKBOX CLICK - SELECT APPROVED MEMBERS
// NO FAMILY ID REQUIRED
// NO THREE DOTS MENU
// FINAL APPROVAL VALIDATION ON SERVER
          // FAMILY TRUSTED MEMBERS:
// NAME CLICK - READ ONLY GROUP-WISE VIEW
// CHECKBOX CLICK - MEMORY SHARING SELECTION
const isTrustedFavourite3 =
    Number(item.sortOrder) === 3;

const isProtectedTrustedList =
    isPrivateTrustedList || isTrustedFavourite3;
          /* =====================================
   PRIVATE TRUSTED MEMBERS
   PREPARE MEMORY SHARING SELECTION
   ===================================== */

function getPrivateSharingMembers() {

    if (!isPrivateTrustedList) {

        return [];

    }

    const privateMembers = new Map();

    const members =
        Array.isArray(item.privateMembers)
            ? item.privateMembers
            : [];

    members.forEach(member => {

        if (!member) return;

        const userId =
            String(member.userId || "").trim();

        if (!userId) return;

        privateMembers.set(userId, {

            familyId: "",

            userId: userId

        });

    });

    return Array.from(
        privateMembers.values()
    );

}
const membersBox = document.createElement('div');

membersBox.style.cssText =
   'display:none; padding:8px 25px; margin-bottom:8px;';
let showFavouriteMembersByMenu = false;
checkbox.checked = !!selectedFavouriteMembers[
    String(item.favouriteListId)
];

if (isPrivateTrustedList) {

    const privateListId =
        String(item.favouriteListId);

    const privateMembers =
        getPrivateSharingMembers();

    checkbox.disabled =
        privateMembers.length === 0;

    checkbox.title =
        privateMembers.length
            ? "Select all approved registered members."
            : "No approved registered members available.";

    if (selectedFavouriteListIds.has(privateListId)) {

        const previousIds = new Set(
            (selectedFavouriteMembers[privateListId] || [])
                .map(member => String(member.userId))
        );

        const validMembers =
            privateMembers.filter(member =>
                previousIds.has(member.userId)
            );

        if (validMembers.length) {

            selectedFavouriteMembers[privateListId] =
                validMembers;

            checkbox.checked = true;

        } else {

            delete selectedFavouriteMembers[privateListId];

            selectedFavouriteListIds.delete(privateListId);

            checkbox.checked = false;

        }

    } else {

        checkbox.checked = false;

    }

}
          checkbox.addEventListener('change', function() {
if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !overlay.isConnected ||
    !checkbox.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
    const listId = String(item.favouriteListId);
// PRIVATE TRUSTED MEMBERS SHARING

if (isPrivateTrustedList) {

    if (checkbox.checked) {

        const privateMembers =
            getPrivateSharingMembers();

        if (!privateMembers.length) {

            checkbox.checked = false;

            delete selectedFavouriteMembers[listId];

            selectedFavouriteListIds.delete(listId);

            showMemoryMessage(
                "Private Trusted Members",
                "No approved registered members available."
            );

            return;

        }

        selectedFavouriteMembers[listId] =
            privateMembers;

        selectedFavouriteListIds.add(listId);

    } else {

        delete selectedFavouriteMembers[listId];

        selectedFavouriteListIds.delete(listId);

    }

    if (openFavouriteMembers) {

        openFavouriteMembers.box.style.display =
            'none';

        openFavouriteMembers = null;

    }

    return;

}
   if (isTrustedFavourite3) {

    checkbox.checked =
        (selectedFavouriteMembers[listId] || [])
            .length > 0;

    showFavouriteMembers();

    return;
}
    if (checkbox.checked) {
       selectedFavouriteListIds.add(listId);
        selectedFavouriteMembers[listId] = [];
        (item.groups || []).forEach(group => {
            (group.members || []).forEach(member => {
                selectedFavouriteMembers[listId].push({
                    familyId: String(group.familyId),
                    userId: String(member.userId)
                });
            });
        });

    } else {
        delete selectedFavouriteMembers[listId];
       selectedFavouriteListIds.delete(listId);
    }

    if (openFavouriteMembers) {
        openFavouriteMembers.box.style.display = 'none';
        openFavouriteMembers = null;
    }
});

async function showTrustedMembersFavourite3(group) {
if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !overlay.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
   
    const listOverlay = document.createElement('div');

    listOverlay.className = 'memory-delete-overlay';

    const listPopup = document.createElement('div');

    listPopup.className =
        'memory-delete-box memory-favourite-popup memory-trusted-members-popup';

    const heading = document.createElement('h3');

    heading.textContent =
        group.familyName || 'Trusted Members';
const selectionHelp = document.createElement('div');

selectionHelp.style.cssText =
    'font-size:12px;color:#52677b;line-height:1.5;margin-bottom:8px;';

selectionHelp.textContent =
    'All approved members receive this memory when the group is selected.';
    const uniqueMembers = new Map();

    (group.members || []).forEach(member => {

        const userId = String(member.userId || '').trim();

        if (userId && !uniqueMembers.has(userId)) {
            uniqueMembers.set(userId, member);
        }

    });

    const members = Array.from(uniqueMembers.values());

    const countLabel = document.createElement('div');

    countLabel.style.cssText =
        'font-size:13px;font-weight:600;color:#2878C8;text-align:center;margin-bottom:12px;';

    countLabel.textContent =
        'Registered Members: ' + members.length;

    const listBox = document.createElement('div');

    listBox.style.cssText =
        'flex:1;min-height:0;overflow-y:auto;text-align:left;';

    const importedMembers = members.filter(member =>
    ['imported', 'auto'].includes(
        String(member.source || '').trim().toLowerCase()
    )
);

const otherMembers = members.filter(member =>
    String(member.source || '').trim().toLowerCase() === 'direct'
);

const unknownMembers = members.filter(member =>
    !['imported', 'auto', 'direct'].includes(
        String(member.source || '').trim().toLowerCase()
    )
);

function renderTrustedSection(title, sectionMembers) {

    const sectionHeading = document.createElement('div');

    sectionHeading.style.cssText =
        'background:#EAF3FF;color:#2878C8;font-size:14px;font-weight:600;padding:8px;border-radius:5px;margin-top:8px;';

    sectionHeading.textContent =
        title + ' (' + sectionMembers.length + ')';

    listBox.appendChild(sectionHeading);

    if (!sectionMembers.length) {

        const emptyRow = document.createElement('div');

        emptyRow.style.cssText =
            'padding:8px;color:#888;font-size:13px;';

        emptyRow.textContent = 'No Members';

        listBox.appendChild(emptyRow);

        return;
    }

    sectionMembers.forEach((member, index) => {

        const row = document.createElement('div');

        row.style.cssText =
    'display:flex;align-items:center;gap:8px;padding:10px 5px;border-bottom:1px solid #eeeeee;color:#2878C8;font-size:14px;';


const memberName = document.createElement('span');

memberName.textContent =
    (index + 1) + '. ' +
    String(member.name || member.loginUserName || '');

row.appendChild(memberName);
listBox.appendChild(row);

    });
}

let trustedNameAscending = true;

function sortTrustedMembers(sectionMembers) {

    return [...sectionMembers].sort((a, b) => {

        const nameA = String(
            a.name || a.loginUserName || ''
        );

        const nameB = String(
            b.name || b.loginUserName || ''
        );

        const comparison = nameA.localeCompare(
            nameB,
            undefined,
            { sensitivity: 'base' }
        );

        return trustedNameAscending
            ? comparison
            : -comparison;

    });
}

function renderTrustedMembersList() {

    listBox.replaceChildren();

    renderTrustedSection(
        'Members from Family Group',
        sortTrustedMembers(importedMembers)
    );

    renderTrustedSection(
        'Other Members Added',
        sortTrustedMembers(otherMembers)
    );

    if (unknownMembers.length) {

        renderTrustedSection(
            'Source Not Identified',
            sortTrustedMembers(unknownMembers)
        );

    }
}

renderTrustedMembersList();

    const closeBtn = document.createElement('button');

    closeBtn.type = 'button';

    closeBtn.textContent = 'Close';

    closeBtn.className = 'memory-favourite-close-btn';

closeBtn.onclick = function() {

    listOverlay.remove();

    showFavouriteMembers();

};
    const sortRow = document.createElement('div');

sortRow.style.cssText = `
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:8px;
    margin-bottom:8px;
`;

countLabel.style.marginBottom = '0';

const sortBtn = document.createElement('button');

sortBtn.type = 'button';

sortBtn.textContent = 'A ↓ Z';

sortBtn.style.cssText = `
    background:#FFFFFF;
    color:#2878C8;
    border:1px solid #2878C8;
    border-radius:5px;
    padding:5px 10px;
    font-size:13px;
    cursor:pointer;
`;

sortBtn.onclick = function() {
if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !overlay.isConnected ||
    !listOverlay.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
    trustedNameAscending = !trustedNameAscending;

    sortBtn.textContent = trustedNameAscending
        ? 'A ↓ Z'
        : 'Z ↓ A';

    renderTrustedMembersList();
};

sortRow.append(countLabel, sortBtn);

listPopup.append(
    heading,
    selectionHelp,
    sortRow,
    listBox,
    closeBtn
);
    listOverlay.appendChild(listPopup);

    document.body.appendChild(listOverlay);

}
  function showFamilyTrustedMembersView() {

    if (
        memoryIsBusy ||
        !token ||
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !overlay.isConnected ||
        !shareGroupsContainer.isConnected
    ) return;

    if (
        document.getElementById(
            'familyTrustedViewOverlay'
        )
    ) return;

    const viewOverlay =
        document.createElement('div');

    viewOverlay.id =
        'familyTrustedViewOverlay';

    viewOverlay.className =
        'memory-delete-overlay';

    const popup =
        document.createElement('div');

    popup.className =
        'memory-delete-box memory-favourite-popup';

    const heading =
        document.createElement('h3');

    heading.textContent =
        'Family Trusted Members';

    const countRow =
        document.createElement('div');

    countRow.style.cssText =
        'display:flex;align-items:center;' +
        'justify-content:space-between;' +
        'gap:8px;margin-bottom:10px;';

    const count =
        document.createElement('b');

    count.style.cssText =
        'font-size:13px;color:#2878C8;';

    const sortBtn =
        document.createElement('button');

    sortBtn.type = 'button';

    sortBtn.textContent = 'A ↕ Z';

    sortBtn.style.cssText =
        'padding:5px 10px;background:white;' +
        'color:#2878C8;border:1px solid #2878C8;' +
        'border-radius:5px;cursor:pointer;';

    countRow.append(count, sortBtn);

    const list =
        document.createElement('div');

    list.style.cssText =
        'max-height:50vh;overflow-y:auto;' +
        'text-align:left;';

    let ascending = true;

    const groups =
        (Array.isArray(item.groups)
            ? item.groups
            : []
        ).map(group => {

            const uniqueMembers = new Map();

            (Array.isArray(group.members)
                ? group.members
                : []
            ).forEach(member => {

                const userId =
                    String(member.userId || '').trim();

                if (!userId) return;

                if (!uniqueMembers.has(userId)) {

                    uniqueMembers.set(
                        userId,
                        member
                    );

                }

            });

            return {

                familyId: group.familyId,

                familyName: group.familyName,

                members:
                    Array.from(uniqueMembers.values())

            };

        });

    function isCurrentView() {

        if (
            sessionStorage.getItem('sessionToken')
                !== token ||
            window.memoryFavouritesCacheToken
                !== token ||
            !overlay.isConnected ||
            !shareGroupsContainer.isConnected
        ) {

            viewOverlay.remove();

            return false;

        }

        return viewOverlay.isConnected;

    }

    function renderFamilyGroups() {

        if (!isCurrentView()) return;

        list.replaceChildren();

        const totalMembers = groups.reduce(

            (total, group) =>
                total + group.members.length,

            0

        );

        count.textContent =
            'Total Members: ' + totalMembers;
sortBtn.style.display =
    totalMembers > 2 ? "inline-block" : "none";
        if (!groups.length) {

            list.textContent =
                'No Family Groups found.';

            return;

        }

        groups.forEach(group => {

            const groupHeading =
                document.createElement('div');

            groupHeading.style.cssText =
                'background:#EAF3FF;' +
                'color:#2878C8;font-size:14px;' +
                'font-weight:600;padding:8px;' +
                'border-radius:5px;margin-top:8px;' +
                'overflow-wrap:anywhere;';

            groupHeading.textContent =
                String(group.familyName || '') +
                ' (' + group.members.length + ')';

            list.appendChild(groupHeading);

            const sortedMembers =
                [...group.members].sort((a, b) => {

                    const result =
                        String(
                            a.name || a.loginUserName || ''
                        ).localeCompare(

                            String(
                                b.name || b.loginUserName || ''
                            ),

                            undefined,

                            { sensitivity: 'base' }

                        );

                    return ascending
                        ? result
                        : -result;

                });

            if (!sortedMembers.length) {

                const empty =
                    document.createElement('div');

                empty.style.cssText =
                    'padding:10px;color:#888;' +
                    'font-size:13px;';

                empty.textContent =
                    'No Approved Registered Members';

                list.appendChild(empty);

            }

            sortedMembers.forEach((member, index) => {

                const memberRow =
                    document.createElement('div');

                memberRow.style.cssText =
                    'padding:10px 6px;' +
                    'font-size:14px;color:#2878C8;' +
                    'border-bottom:1px solid #eeeeee;' +
                    'overflow-wrap:anywhere;';

                memberRow.textContent =
                    (index + 1) + '. ' +
                    String(
                        member.name ||
                        member.loginUserName ||
                        ''
                    );

                list.appendChild(memberRow);

            });

        });

    }

    sortBtn.onclick = function() {

        if (!isCurrentView()) return;

        ascending = !ascending;

        renderFamilyGroups();

    };

    const closeBtn =
        document.createElement('button');

    closeBtn.type = 'button';

    closeBtn.textContent = 'Close';

    closeBtn.className =
        'memory-favourite-close-btn';

    closeBtn.onclick = function() {

        viewOverlay.remove();

    };

    popup.append(

        heading,

        countRow,

        list,

        closeBtn

    );

    viewOverlay.appendChild(popup);

    document.body.appendChild(viewOverlay);

    renderFamilyGroups();

}        
function showFavouriteMembers() {
    if (
        memoryIsBusy ||
        !token ||
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !overlay.isConnected ||
        !shareGroupsContainer.isConnected
    ) {
        return;
    }
   if (isPrivateTrustedList) {

    if (
typeof window.openPrivateTrustedMembersView
       !== "function"
    ) {

        showMemoryMessage(
            "Error",
            "Private Trusted Members page unavailable."
        );

        return;

    }

window.openPrivateTrustedMembersView();
    return;

}
    if (Number(item.sortOrder) === 3) {

        const groups = item.groups || [];

        const groupOverlay = document.createElement('div');
        groupOverlay.className = 'memory-delete-overlay';

        const groupPopup = document.createElement('div');
        groupPopup.className =
            'memory-delete-box memory-favourite-popup';

        const heading = document.createElement('h3');
heading.textContent = 'Family Trusted Members';
        groupPopup.appendChild(heading);
const sharingHelp = document.createElement('div');

sharingHelp.style.cssText =
    'font-size:12px;color:#52677b;line-height:1.5;margin-bottom:10px;';

sharingHelp.textContent =
'Select a group to share with all current and future approved members. Tap the group name to view members.';
groupPopup.appendChild(sharingHelp);
        groups.forEach(group => {

            const groupBtn = document.createElement('button');

            groupBtn.type = 'button';

groupBtn.textContent =
    group.familyName +
    (
        selectedTrustedGroupIDs.has(
            String(group.familyId)
        )
            ? ' (Entire Group)'
            : ''
    );
            groupBtn.style.cssText = `
                display:block;
                width:100%;
                margin:8px 0;
                padding:12px;
                border:1px solid #2878C8;
                border-radius:8px;
                background:#FFFFFF;
                color:#2878C8;
                font-size:15px;
                font-weight:600;
                text-align:left;
                cursor:pointer;
            `;

            groupBtn.onclick = function() {
if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !overlay.isConnected ||
    !groupOverlay.isConnected ||
    !groupBtn.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
                groupOverlay.remove();

                showTrustedMembersFavourite3(group);

            };

const groupRow = document.createElement('div');

groupRow.style.cssText = `
    display:flex;
    align-items:center;
    gap:8px;
    width:100%;
`;

const groupCheck = document.createElement('input');

groupCheck.type = 'checkbox';

groupCheck.style.cssText = `
    width:18px;
    height:18px;
    flex-shrink:0;
`;

const listId = String(item.favouriteListId);
const groupId = String(group.familyId);

const groupMembers = (group.members || [])
    .filter(member => member.userId)
    .map(member => ({
        familyId: groupId,
        userId: String(member.userId)
    }));

groupCheck.disabled = !groupMembers.length;

const selectedGroupUserIds = new Set(
    (selectedFavouriteMembers[listId] || [])
        .filter(member =>
            String(member.familyId) === groupId
        )
        .map(member =>
            String(member.userId)
        )
);

const selectedCount = groupMembers.filter(member =>
    selectedGroupUserIds.has(String(member.userId))
).length;

groupCheck.checked =
    selectedTrustedGroupIDs.has(groupId);

groupCheck.indeterminate =
    !selectedTrustedGroupIDs.has(groupId) &&
    selectedCount > 0;
groupCheck.onchange = function() {
if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !overlay.isConnected ||
    !groupOverlay.isConnected ||
    !groupCheck.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
    let selected = 
        (selectedFavouriteMembers[listId] || [])
        .filter(member =>
            String(member.familyId) !== groupId
        );

    if (groupCheck.checked) {

    selectedTrustedGroupIDs.add(groupId);

    selected.push(...groupMembers);

} else {

    selectedTrustedGroupIDs.delete(groupId);

}

    if (selected.length) {

        selectedFavouriteMembers[listId] = selected;
        selectedFavouriteListIds.add(listId);

    } else {

        delete selectedFavouriteMembers[listId];
        selectedFavouriteListIds.delete(listId);

    }

    checkbox.checked = selected.length > 0;
groupCheck.indeterminate = false;

groupBtn.textContent =
    group.familyName +
    (
        selectedTrustedGroupIDs.has(groupId)
            ? ' (Entire Group)'
            : ''
    );
};

groupRow.append(groupCheck, groupBtn);
           groupPopup.appendChild(groupRow);
        });

        if (!groups.length) {

            const message = document.createElement('p');

            message.textContent = 'No Family Groups found.';

            groupPopup.appendChild(message);

        }

        const closeBtn = document.createElement('button');

        closeBtn.type = 'button';

        closeBtn.textContent = 'Close';

        closeBtn.className = 'memory-favourite-close-btn';

        closeBtn.onclick = function() {

            groupOverlay.remove();

        };

        groupPopup.appendChild(closeBtn);

        groupOverlay.appendChild(groupPopup);

        document.body.appendChild(groupOverlay);

        return;
    }
   // Previous open list close
    if (openFavouriteMembers) {
        openFavouriteMembers.box.style.display = 'none';
    }

    membersBox.innerHTML = '';

    // HEADER: Favourite Name + List title
    const header = document.createElement('div');
    header.style.cssText =
        'display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 0; margin-bottom:8px; border-bottom:1px solid #c4d4ff;';

    const listHeading = document.createElement('strong');
    listHeading.textContent = item.listName || '';
    listHeading.style.cssText =
        'font-size:15px; color:#2d5274; flex:1;';

    const listTitle = document.createElement('span');
    listTitle.textContent = 'List';
    listTitle.style.cssText =
        'font-size:14px; font-weight:700; color:#7952b3;';

    header.append(listHeading, listTitle);
    membersBox.appendChild(header);

    let serialNumber = 0;

    (item.groups || []).forEach(group => {

        (group.members || []).forEach(member => {

            serialNumber++;

            const memberRow = document.createElement('div');
            memberRow.className = 'memory-favourite-member-row';

            memberRow.style.cssText =
                'display:flex; align-items:center; gap:10px; width:100%; padding:7px 0; border-bottom:1px solid #eeeeee;';

            // Serial Number
            const serialNo = document.createElement('span');
            serialNo.textContent = serialNumber + '.';
            serialNo.style.cssText =
                'width:22px; flex:0 0 22px; text-align:right; color:#555;';

            // Member Name
            const memberName = document.createElement('span');
            memberName.textContent =
                member.name || member.loginUserName || '';
            memberName.style.cssText =
                'flex:1; text-align:left;';

            // DELETE BUTTON
            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.textContent = '×';
            removeBtn.title = 'Remove Member';
            removeBtn.style.cssText =
                'width:28px; height:28px; flex:0 0 28px; border:none; border-radius:50%; background:transparent; color:#d93025; font-size:23px; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center;';

            removeBtn.addEventListener('click', async function(event) {

                event.stopPropagation();
if (
    memoryIsBusy ||
    removeBtn.disabled ||
    sessionStorage.getItem('sessionToken') !== token ||
    !overlay.isConnected ||
    !removeBtn.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
                const confirmed = await showFavouriteConfirm(
                    'Remove this member from this Favourite List?'
                );

if (
    !confirmed ||
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token ||
    !removeBtn.isConnected
) {
    return;
}
                removeBtn.disabled = true;
const closeProcessing = showFavouriteProcessing(
    'Removing member... Please wait.'
);
                const removeParams = new URLSearchParams({
                    action: 'removeMemoryFavourite',
                    sessionToken: token,
                    familyId: group.familyId,
                    userId: member.userId,
                    favouriteListId: item.favouriteListId
                });

                try {

                    const response = await fetch(MEMORY_API, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded'
                        },
                        body: removeParams
                    });

const result = await response.json();

if (await window.handleExpiredSession(result, token)) {
    closeProcessing();
    return;
}
if (
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token
) {
    closeProcessing();
    return;
}

if (result.status !== 'success') {
    throw new Error(
        result.message || 'Member removal failed.'
    );
}

closeProcessing();

refreshFavouriteListsAfterChange();

showMemoryMessage(
    'Success',
    'Member removed from Favourite List.'
);
                } catch (error) {

    closeProcessing();

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !removeBtn.isConnected
    ) {
        return;
    }

    removeBtn.disabled = false;

    showMemoryMessage('Error', error.message);
}

            });

            memberRow.append(serialNo, memberName, removeBtn);
            membersBox.appendChild(memberRow);

        });

    });

    if (serialNumber === 0) {
        const emptyMessage = document.createElement('div');
        emptyMessage.textContent = 'No Members in this Favourite List.';
        emptyMessage.style.cssText =
            'padding:12px 0; text-align:center; color:#888; font-size:13px;';

        membersBox.appendChild(emptyMessage);
    }

   membersBox.style.display = 'block';

// Create separate List Popup
const listOverlay = document.createElement('div');
listOverlay.className = 'memory-delete-overlay';

const listPopup = document.createElement('div');
listPopup.className =
    'memory-delete-box memory-favourite-popup';

const popupHeading = document.createElement('h3');
popupHeading.textContent = item.listName || 'Favourite List';

const closeBtn = document.createElement('button');
closeBtn.type = 'button';
closeBtn.textContent = 'Close';
closeBtn.className = 'memory-favourite-close-btn';

closeBtn.onclick = function() {
    listOverlay.remove();
    openFavouriteMembers = null;
};

listPopup.append(popupHeading, membersBox, closeBtn);
listOverlay.appendChild(listPopup);
document.body.appendChild(listOverlay);

openFavouriteMembers = {
    box: listOverlay
};
}


    const name = document.createElement('div');
name.textContent =
    isPrivateTrustedList
        ? 'Private Trusted Members'
        : isTrustedFavourite3
            ? 'Family Trusted Members'
            : (item.listName || '');
          name.style.cssText =
                'padding:12px 8px; margin:6px 0; cursor:pointer; user-select:none;';
          name.style.flex = '1';
name.style.minWidth = '0';
name.style.textAlign = 'left';
if (isProtectedTrustedList) {

    name.onclick = function(event) {

        event.stopPropagation();

        if (isPrivateTrustedList) {

            showFavouriteMembers();

        } else if (isTrustedFavourite3) {

            showFamilyTrustedMembersView();

        }

    };

}        
const menuBtn = document.createElement('button');
          menuBtn.classList.add('memory-favourite-menu-trigger');
menuBtn.type = 'button';
menuBtn.textContent = '⋮';
menuBtn.title = 'Favourite List Options';
menuBtn.style.cssText =
    'border:none; background:transparent; font-size:24px; cursor:pointer; padding:4px 10px; color:#2d5274;';
          const menuBox = document.createElement('div');
          menuBox.classList.add('memory-favourite-menu');
menuBox.style.cssText = `
    display:none;
    position:fixed;
    flex-direction:column;
    align-items:stretch;
    justify-content:flex-start;
    gap:0;
    width:110px;
    max-width:calc(100vw - 16px);
    max-height:calc(100vh - 16px);
    overflow-y:auto;
    box-sizing:border-box;
    margin:0;
    padding:3px 5px;
    background:#ffffff;
    border:1px solid #b6c8de;
    border-radius:8px;
    box-shadow:0 4px 14px rgba(0,0,0,0.18);
    z-index:10;
`;
       const parentFavouritesOverlay = overlay;  
          function showFavouriteConfirm(message) {
    return new Promise(resolve => {
        const confirmOverlay = document.createElement('div');
        confirmOverlay.className = 'memory-delete-overlay';
        const confirmBox = document.createElement('div');
        confirmBox.className =
            'memory-delete-box memory-favourite-popup';
        const heading = document.createElement('h3');
        heading.textContent = 'Confirm Delete';
        const messageText = document.createElement('p');
        messageText.textContent = message;
        const buttons = document.createElement('div');
      buttons.style.cssText =
    'display:flex; justify-content:center; gap:10px; margin-top:15px; width:100%;';
        const yesBtn = document.createElement('button');
        yesBtn.textContent = 'Yes';
        yesBtn.style.cssText =
    'flex:1; max-width:110px; height:36px; background:#d93025; color:white; border:0; border-radius:6px; cursor:pointer;';
        const noBtn = document.createElement('button');
        noBtn.textContent = 'Cancel';
       noBtn.style.cssText =
    'flex:1; max-width:110px; height:36px; background:#2196f3; color:white; border:0; border-radius:6px; cursor:pointer;';

        yesBtn.onclick = () => {
            confirmOverlay.remove();
            resolve(true);
        };

        noBtn.onclick = () => {
            confirmOverlay.remove();
            resolve(false);
        };

        buttons.append(yesBtn, noBtn);
        confirmBox.append(heading, messageText, buttons);
        confirmOverlay.appendChild(confirmBox);
        document.body.appendChild(confirmOverlay);
    });
}

// Block all screen actions while Favourite operation is processing
function showFavouriteProcessing(message) {

    const processingOverlay = document.createElement('div');
    processingOverlay.className = 'memory-delete-overlay';
    processingOverlay.style.zIndex = '2000000';

    const processingBox = document.createElement('div');
    processingBox.className = 'memory-delete-box';

    const processingText = document.createElement('p');
    processingText.textContent = message;
    processingText.style.margin = '0';

    processingBox.appendChild(processingText);
    processingOverlay.appendChild(processingBox);
    document.body.appendChild(processingOverlay);

    return function closeProcessing() {
        processingOverlay.remove();
    };
}
          
async function openAddFavouriteMembers(item) {

    const token = sessionStorage.getItem('sessionToken') || '';
const closeProcessing = showFavouriteProcessing(
        'Loading members... Please wait.'
    );
    try {
        const params = new URLSearchParams({
            action: 'getMemoryShareOptions',
            sessionToken: token
        });

        const response = await fetch(MEMORY_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: params
        });

const result = await response.json();

if (await window.handleExpiredSession(result, token)) {
    closeProcessing();
    return;
}
if (
    !token ||
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token ||
    !parentFavouritesOverlay.isConnected ||
    !shareGroupsContainer.isConnected
) {
    closeProcessing();
    return;
}

if (result.status !== 'success') {
    throw new Error(result.message || 'Unable to load Family Groups.');
}
closeProcessing();
        const overlay = document.createElement('div');
        overlay.className = 'memory-delete-overlay';

        const box = document.createElement('div');
        box.className = 'memory-delete-box memory-favourite-popup';

        const heading = document.createElement('h3');
        heading.textContent = 'Add Members - ' + item.listName;

        const groupsBox = document.createElement('div');
        groupsBox.style.cssText =
            'max-height:60vh; overflow-y:auto; padding:10px;';
const filterLabel = document.createElement('label');
filterLabel.style.cssText =
    'display:none; align-items:center; gap:8px; padding:8px 10px; font-weight:600;';

const showSelectedOnly = document.createElement('input');
showSelectedOnly.type = 'checkbox';

filterLabel.append(showSelectedOnly, 'Show Selected Only');
filterLabel.style.display = 'none';
       function updateShowSelectedOnlyVisibility() {
    const hasSelection = groupsBox.querySelector(
        '.add-favourite-member-check:checked'
    );

    filterLabel.style.display = hasSelection ? 'flex' : 'none';

    if (!hasSelection) {
        showSelectedOnly.checked = false;

        groupsBox.querySelectorAll('.add-favourite-member-row')
            .forEach(row => row.style.display = 'flex');
    }
}
      


const existingLists = lists;

const currentList = (existingLists || []).find(
    list => list.favouriteListId === item.favouriteListId
);

const alreadyAdded = new Set();

(currentList?.groups || []).forEach(group => {
    (group.members || []).forEach(member => {
        alreadyAdded.add(group.familyId + ':' + member.userId);
    });
});

        (result.groups || []).forEach(group => {
const availableMembers = (group.members || []).filter(member =>
    !alreadyAdded.has(group.familyId + ':' + member.userId)
);

            const groupLabel = document.createElement('label');
            groupLabel.style.cssText =
                'display:flex; gap:10px; padding:12px 5px; font-weight:600;';

            const groupCheck = document.createElement('input');
            groupCheck.type = 'checkbox';
groupCheck.addEventListener('click', (event) => {

    if (!availableMembers.length) {

        event.preventDefault();
        event.stopPropagation();

        groupCheck.checked = false;

        showMemoryMessage(
            'Select Members',
            'Members not found in this group.'
        );
    }
});          
            groupLabel.append(
                groupCheck,
                document.createTextNode(group.familyName || 'Family')
            );

            const membersBox = document.createElement('div');
            membersBox.style.cssText =
                'display:none; padding:5px 25px;';
if (!availableMembers.length) {
    membersBox.textContent = 'Members not available';
    membersBox.style.display = 'block';
    membersBox.style.color = '#888';
    membersBox.style.fontSize = '13px';
    membersBox.style.padding = '5px 25px';
}
availableMembers.forEach(member => {
                const memberLabel = document.createElement('label');
                memberLabel.style.cssText =
                    'display:flex; gap:10px; padding:7px 0;';
memberLabel.classList.add('add-favourite-member-row');
                const memberCheck = document.createElement('input');
                memberCheck.type = 'checkbox';
                memberCheck.className = 'add-favourite-member-check';
                memberCheck.value = member.userId;
                memberCheck.dataset.familyId = group.familyId;

                const memberName = document.createElement('span');
                memberName.textContent = member.name || member.loginUserName || '';

            memberCheck.addEventListener('change', function() {
               if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !parentFavouritesOverlay.isConnected ||
    !overlay.isConnected ||
    !memberCheck.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
    updateShowSelectedOnlyVisibility();

    if (showSelectedOnly.checked) {
        memberLabel.style.display =
            memberCheck.checked ? 'flex' : 'none';
    }

    saveBtn.disabled = !groupsBox.querySelector(
        '.add-favourite-member-check:checked'
    );
});

memberLabel.append(memberCheck, memberName);
membersBox.appendChild(memberLabel);
            });

           showSelectedOnly.addEventListener('change', function() {
              if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !parentFavouritesOverlay.isConnected ||
    !overlay.isConnected ||
    !showSelectedOnly.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
    groupsBox.querySelectorAll('.add-favourite-member-row')
        .forEach(memberLabel => {
            const memberCheck = memberLabel.querySelector(
                '.add-favourite-member-check'
            );

            memberLabel.style.display =
                showSelectedOnly.checked && !memberCheck.checked
                    ? 'none'
                    : 'flex';
        });
});
            groupCheck.addEventListener('change', () => {
               if (
    memoryIsBusy ||
    sessionStorage.getItem('sessionToken') !== token ||
    !parentFavouritesOverlay.isConnected ||
    !overlay.isConnected ||
    !groupCheck.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
                membersBox.style.display =
                    groupCheck.checked ? 'block' : 'none';

               if (!groupCheck.checked) {
    membersBox.querySelectorAll('input')
        .forEach(cb => cb.checked = false);

    updateShowSelectedOnlyVisibility();
}
            });

            groupsBox.append(groupLabel, membersBox);
        });

        const buttonRow = document.createElement('div');
buttonRow.style.cssText =
    'display:flex; gap:10px; justify-content:center; margin-top:12px;';
const saveBtn = document.createElement('button');
saveBtn.type = 'button';
saveBtn.textContent = 'Add';
saveBtn.disabled = true;
saveBtn.style.cssText =
    'flex:1; max-width:110px; height:34px; padding:6px 10px; background:#2e8b57; color:white; border:none; border-radius:6px; font-size:14px; font-weight:600; cursor:pointer;';
const closeBtn = document.createElement('button');
closeBtn.type = 'button';
closeBtn.textContent = 'Close';
closeBtn.style.cssText =
    'flex:1; max-width:110px; height:34px; padding:6px 10px; background:#2196f3; color:white; border:none; border-radius:6px; font-size:14px; font-weight:600; cursor:pointer;';
closeBtn.onclick = () => overlay.remove();

buttonRow.append(saveBtn, closeBtn);
        closeBtn.onclick = () => overlay.remove();

        saveBtn.onclick = async () => {
if (
    memoryIsBusy ||
    saveBtn.disabled ||
    !token ||
    sessionStorage.getItem('sessionToken') !== token ||
    !parentFavouritesOverlay.isConnected ||
    !overlay.isConnected ||
    !saveBtn.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
            const selected = Array.from(
                groupsBox.querySelectorAll('.add-favourite-member-check:checked')
            );

            if (!selected.length) {
                showMemoryMessage(
                    'Select Members',
                    'Please select at least one member.'
                );
                return;
            }

           saveBtn.disabled = true;

const closeProcessing = showFavouriteProcessing(
    'Adding members... Please wait.'
);

try {
    for (const cb of selected) {
    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !overlay.isConnected
    ) {
        closeProcessing();
        return;
    }
                    const saveParams = new URLSearchParams({
                        action: 'addMemoryFavourite',
                        sessionToken: token,
                        familyId: cb.dataset.familyId,
                        userId: cb.value,
                        favouriteListId: item.favouriteListId
                    });

                    const saveResponse = await fetch(MEMORY_API, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded'
                        },
                        body: saveParams
                    });

const saveResult = await saveResponse.json();

if (await window.handleExpiredSession(saveResult, token)) {
    closeProcessing();
    return;
}
if (
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token
) {
    closeProcessing();
    return;
}


if (!overlay.isConnected) {
    closeProcessing();
    return;
}
                    if (saveResult.status !== 'success') {
                        throw new Error(
                            saveResult.message || 'Member save failed.'
                        );
                    }
                }


closeProcessing();


overlay.remove();

refreshFavouriteListsAfterChange();
showMemoryMessage(
    'Success',
    'Selected Members added to ' + item.listName + '.'
);
           } catch (error) {

    closeProcessing();

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token
    ) {
        return;
    }

  overlay.remove();

refreshFavouriteListsAfterChange();

showMemoryMessage('Error', error.message);
}
        };

box.append(heading, filterLabel, groupsBox, buttonRow);
       overlay.appendChild(box);
        document.body.appendChild(overlay);

    } catch (error) {

    closeProcessing();

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !parentFavouritesOverlay.isConnected ||
        !shareGroupsContainer.isConnected
    ) {
        return;
    }

    showMemoryMessage('Error', error.message);
}
}const menuColors = {
    List: '#7952b3',
    Add: '#2e8b57',
    Rename: '#ed8b24',
    Delete: '#d93025'
};

(
    isProtectedTrustedList
        ? []
        : ['List', 'Add', 'Rename', 'Delete']
).forEach(option => {
    const optionBtn = document.createElement('button');
    optionBtn.type = 'button';
    optionBtn.textContent = option;

optionBtn.style.cssText = `
    display:block;
    width:100%;
    min-height:34px;
    padding:8px 12px;
    margin:0;
    box-sizing:border-box;
    border:none;
    border-bottom:1px solid #eeeeee;
    border-radius:0;
    background:transparent;
    color:${menuColors[option]};
    cursor:pointer;
    font-size:13px;
    font-weight:600;
    text-align:left;
    white-space:nowrap;
`;

if (option === 'Delete') {

    optionBtn.style.borderBottom = 'none';

}

    menuBox.appendChild(optionBtn);
if (option === 'Delete') {

    const isSystemFavouriteList =
        /^Favourite\s*[123]$/i.test(
            String(item.listName || '').trim()
        );

    const memberCount = (item.groups || []).reduce(
        (total, group) =>
            total + (group.members || []).length,
        0
    );

    if (isSystemFavouriteList && memberCount === 0) {
        optionBtn.disabled = true;

        optionBtn.style.color = '#aaaaaa';
        optionBtn.style.cursor = 'not-allowed';
        optionBtn.style.opacity = '0.5';
    }
}
    if (option === 'List') {
    optionBtn.onclick = function(event) {
        event.stopPropagation();
        menuBox.style.display = 'none';
showFavouriteMembers();   };
}

    if (option === 'Add') {
        optionBtn.onclick = function() {
            menuBox.style.display = 'none';
            openAddFavouriteMembers(item);
        };
    }

    if (option === 'Rename') {
        optionBtn.onclick = function() {
            menuBox.style.display = 'none';
            renameList();
        };
    }
if (option === 'Delete') {
    optionBtn.onclick = async function() {
        menuBox.style.display = 'none';

        const confirmed = await showFavouriteConfirm(
'Are you sure you want to delete this Favourite List?'        );

if (
    !confirmed ||
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token ||
    !optionBtn.isConnected
) {
    return;
}
optionBtn.disabled = true;

const closeProcessing = showFavouriteProcessing(
    'Deleting Favourite List... Please wait.'
);

try {
    const deleteParams = new URLSearchParams({
                action: 'deleteMemoryFavouriteList',
                sessionToken: token,
                favouriteListID: item.favouriteListId
            });

            const deleteResponse = await fetch(MEMORY_API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: deleteParams
            });

const deleteResult = await deleteResponse.json();

if (await window.handleExpiredSession(deleteResult, token)) {
    closeProcessing();
    return;
}if (
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token
) {
    closeProcessing();
    return;
}
            if (deleteResult.status !== 'success') {
                throw new Error(
                    deleteResult.message || 'Delete failed.'
                );
            }

closeProcessing();

refreshFavouriteListsAfterChange();

showMemoryMessage(
    'Success',
    'Favourite List deleted successfully.'
);
       } catch (error) {

    closeProcessing();

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !optionBtn.isConnected
    ) {
        return;
    }

    optionBtn.disabled = false;

    showMemoryMessage('Error', error.message);
}
    };
}
});
menuBtn.addEventListener('click', function(event) {

    event.stopPropagation();

    if (
        isProtectedTrustedList ||
        memoryIsBusy ||
        sessionStorage.getItem('sessionToken') !== token ||
        !overlay.isConnected ||
        !menuBtn.isConnected ||
        !shareGroupsContainer.isConnected
    ) return;

    const isOpen =
        menuBox.style.display !== 'none';

    if (openFavouriteMenu) {

        openFavouriteMenu.style.display = 'none';

        openFavouriteMenu = null;

    }

    if (isOpen) return;

    if (openFavouriteMembers) {

        openFavouriteMembers.box.style.display = 'none';

        openFavouriteMembers = null;

    }

    menuBox.style.visibility = 'hidden';

    menuBox.style.display = 'flex';

    const buttonRect =
        menuBtn.getBoundingClientRect();

    const menuWidth =
        menuBox.offsetWidth;

    const menuHeight =
        menuBox.offsetHeight;

    const viewportWidth =
        document.documentElement.clientWidth;

    const viewportHeight =
        document.documentElement.clientHeight;

    const left = Math.max(

        8,

        Math.min(
            buttonRect.right - menuWidth,
            viewportWidth - menuWidth - 8
        )

    );

    let top = buttonRect.bottom + 4;

    if (
        top + menuHeight >
        viewportHeight - 8
    ) {

        top = Math.max(
            8,
            buttonRect.top - menuHeight - 4
        );

    }

    menuBox.style.left = left + 'px';

    menuBox.style.top = top + 'px';

    menuBox.style.visibility = 'visible';

    openFavouriteMenu = menuBox;

});
          name.style.flex = '1';
name.style.minWidth = '0';

menuBtn.style.width = '32px';
menuBtn.style.minWidth = '32px';
menuBtn.style.marginLeft = 'auto';
menuBtn.style.textAlign = 'center';
            let pressTimer = null;
            let longPressed = false;

const renameList = async () => {

    if (isProtectedTrustedList) {
        return;
    }               
              const oldName = item.listName || '';

const newName = await new Promise(resolve => {

    const renameOverlay = document.createElement('div');
    renameOverlay.className = 'memory-delete-overlay';

    const renameBox = document.createElement('div');
    renameBox.className =
        'memory-delete-box memory-favourite-popup';

    const heading = document.createElement('h3');
    heading.textContent = 'Rename Favourite List';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.value = oldName;
    nameInput.placeholder = 'Enter Favourite List Name';
    nameInput.style.cssText =
        'width:100%; box-sizing:border-box; padding:10px; border:1px solid #9bb9d4; border-radius:7px; font-size:15px;';

    const buttons = document.createElement('div');
    buttons.style.cssText =
        'display:flex; gap:10px; justify-content:center; margin-top:15px; width:100%;';

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'Save';
    saveBtn.style.cssText =
        'flex:1; max-width:110px; height:36px; background:#2e8b57; color:white; border:0; border-radius:6px; cursor:pointer;';

    const cancelBtn = document.createElement('button');
    cancelBtn.textContent = 'Cancel';
    cancelBtn.style.cssText =
        'flex:1; max-width:110px; height:36px; background:#2196f3; color:white; border:0; border-radius:6px; cursor:pointer;';

    saveBtn.onclick = () => {
        renameOverlay.remove();
        resolve(nameInput.value);
    };

    cancelBtn.onclick = () => {
        renameOverlay.remove();
        resolve(null);
    };

    buttons.append(saveBtn, cancelBtn);
    renameBox.append(heading, nameInput, buttons);
    renameOverlay.appendChild(renameBox);
    document.body.appendChild(renameOverlay);

    nameInput.focus();
    nameInput.select();
});

if (
    newName === null ||
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token ||
    !name.isConnected
) {
    return;
}
const cleanName = newName.trim();
                if (!cleanName) {
                    showMemoryMessage(
                        'Invalid Name',
                        'Please enter a list name.'
                    );
                    return;
                }

                if (cleanName === oldName) return;

                // Update UI immediately
                item.listName = cleanName;
                name.textContent = cleanName;

             const renameParams = new URLSearchParams({
    action: 'renameMemoryFavouriteList',
    sessionToken: token,
    favouriteListID: item.favouriteListId,
    listName: cleanName
});
                try {
                    const renameResponse = await fetch(MEMORY_API, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded'
                        },
                        body: renameParams
                    });

const renameResult = await renameResponse.json();

if (await window.handleExpiredSession(renameResult, token)) {
    return;
}                  if (
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token
) {
    return;
}

if (renameResult.status !== 'success') {
    throw new Error(
        renameResult.message || 'Favourite List rename failed.'
    );
}
refreshFavouriteListsAfterChange();
               } catch (error) {

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        window.memoryFavouritesCacheToken !== token ||
        !name.isConnected
    ) {
        return;
    }

    item.listName = oldName;
    name.textContent = oldName;

    showMemoryMessage('Error', error.message);
}
            };

if (!isProtectedTrustedList) {
   // Desktop: Double click to rename
    name.addEventListener('dblclick', renameList);

    // Mobile: Long press to rename
    name.addEventListener('touchstart', () => {
        longPressed = false;

        pressTimer = setTimeout(() => {
            longPressed = true;
            renameList();
        }, 650);
    }, { passive: true });

    name.addEventListener('touchend', () => {
        clearTimeout(pressTimer);
    });

    name.addEventListener('touchmove', () => {
        clearTimeout(pressTimer);
    });

    name.addEventListener('touchcancel', () => {
        clearTimeout(pressTimer);
    });

}
row.append(checkbox, name);

if (!isProtectedTrustedList) {

    row.appendChild(menuBtn);

}

itemsBox.appendChild(row);

if (!isProtectedTrustedList) {

overlay.appendChild(menuBox);
    itemsBox.appendChild(membersBox);

}
       });
// Close expanded Favourite List when clicking outside it
const closeFavouriteMembersOnOutsideClick = function(event) {
    if (!overlay.isConnected) {
        document.removeEventListener(
            'click',
            closeFavouriteMembersOnOutsideClick
        );
        return;
    }

    if (!openFavouriteMembers) return;

if (
    !openFavouriteMembers.box.contains(event.target) &&
    !event.target.closest('.memory-favourite-list-row') &&
    !event.target.closest('.memory-favourite-menu')
) {        openFavouriteMembers.box.style.display = 'none';
        openFavouriteMembers = null;
    }
};
document.addEventListener(
    'click',
    closeFavouriteMembersOnOutsideClick
);
      // Close Floating Favourite Menu on outside click

overlay.addEventListener('click', function(event) {

    if (!openFavouriteMenu) return;

    if (
        event.target.closest('.memory-favourite-menu') ||
        event.target.closest('.memory-favourite-menu-trigger')
    ) {
        return;
    }

    openFavouriteMenu.style.display = 'none';

    openFavouriteMenu = null;

}, true);

// Close Floating Menu when scrolling

itemsBox.addEventListener('scroll', function() {

    if (!openFavouriteMenu) return;

    openFavouriteMenu.style.display = 'none';

    openFavouriteMenu = null;

}, { passive: true });
  } catch (error) {

    if (
    !overlay.isConnected ||
    sessionStorage.getItem('sessionToken') !== token ||
    window.memoryFavouritesCacheToken !== token ||
    window.memoryFavouritesCacheVersion !== popupCacheVersion
) {
        return;
    }

    itemsBox.textContent = 'Unable to load Favourite Lists.';
    showMemoryMessage('Error', error.message);
}
});
let selectedFavouriteMembers = {};
let selectedFavouriteListIds = new Set();
   let selectedFavouriteCacheVersion =
    window.memoryFavouritesCacheVersion;
const selectedTrustedGroupIDs = new Set();
let selectedMemoryShareType = '';
let memoryShareOptionsLoaded = false;
let memoryShareGroupsData = [];
   

   function updateMemoryVisibilityControls() {
    const selected = document.querySelector(
        'input[name="memoryShareType"]:checked'
    );

    selectedMemoryShareType = selected ? selected.value : '';

    // Entire Group: member selection అవసరం లేదు
    // Favourites: Favourite List ఆధారంగా access
    // Custom: individual members ఎంపిక

// Favourite Members panel form కింద కనిపించకూడదు.
// Favourite selection My Favourite List popup ద్వారానే జరుగుతుంది.
favouritesPanel.hidden = true;
    // Shared memories cannot be marked Sensitive.
    if (selectedMemoryShareType && memoryPrivacySelect.value === 'Sensitive') {
        memoryPrivacySelect.value = 'Normal';
    }
}

    async function loadMemoryShareOptions() {
        if (memoryShareOptionsLoaded) return;
        const token = sessionStorage.getItem('sessionToken') || '';
        if (!token) throw new Error('Login session expired. Please login again.');
        const params = new URLSearchParams({action:'getMemoryShareOptions', sessionToken:token});
        const response = await fetch(MEMORY_API, {
            method:'POST',
            headers:{'Content-Type':'application/x-www-form-urlencoded'},
            body:params
        });
const result = await response.json();

if (await window.handleExpiredSession(result, token)) {
    return;
}
if (
    sessionStorage.getItem('sessionToken') !== token ||
    !shareGroupsContainer.isConnected
) {
    return;
}

if (result.status !== 'success') {
    throw new Error(
        result.message || 'Unable to load Family Groups.'
    );
}
        memoryShareGroupsData = Array.isArray(result.groups) ? result.groups : [];
        memoryShareOptionsLoaded = true;
        renderMemoryShareGroups();
        if (!memoryShareGroupsData.length) {
            shareGroupsContainer.textContent = 'No Family Groups with registered app members were found for your account.';
        }
    }
    function renderMemoryShareGroups() {
        shareGroupsContainer.innerHTML = '';
        memoryShareGroupsData.forEach((group, groupIndex) => {
            const card = document.createElement('div');
            card.className = 'memory-share-group';
            const title = document.createElement('label');
            title.className = 'memory-share-group-title';
            const groupCheck = document.createElement('input');
            groupCheck.type = 'checkbox';
            groupCheck.className = 'memory-share-group-check';
            groupCheck.dataset.groupIndex = String(groupIndex);
            const groupName = document.createElement('span');
            groupName.textContent = (group.familyName || 'Family') + ' (' + group.familyId + ')';
            title.append(groupCheck, groupName);
            card.appendChild(title);

            const membersBox = document.createElement('div');
            membersBox.className = 'memory-share-members';
            membersBox.hidden = true;
            (group.members || []).forEach(member => {
                const memberLabel = document.createElement('label');
                memberLabel.className = 'memory-share-member';
                const memberCheck = document.createElement('input');
                memberCheck.type = 'checkbox';
                memberCheck.className = 'memory-share-member-check';
                memberCheck.dataset.familyId = group.familyId;
                memberCheck.value = member.userId;
                const memberName = document.createElement('span');
                memberName.textContent = member.name + (member.loginUserName ? ' (' + member.loginUserName + ')' : '');
                memberLabel.append(memberCheck, memberName);
                membersBox.appendChild(memberLabel);
               memberCheck.addEventListener('change', () => {

    if (selectedMemoryShareType !== 'custom') return;

    const selectedCount = shareGroupsContainer
        .querySelectorAll('.memory-share-member-check:checked')
        .length;

    if (selectedCount > 5) {
        memberCheck.checked = false;

        showMemoryMessage(
            'Maximum Limit',
            'You can select maximum 5 members only.'
        );
    }

});
            });
         groupCheck.addEventListener('change', () => {

    if (groupCheck.checked && !(group.members || []).length) {

        groupCheck.checked = false;

        membersBox.hidden = true;

        showMemoryMessage(
            'Select Members',
            'Members not found in this group.'
        );

        return;
    }

    const showMembers =
        selectedMemoryShareType === 'custom' &&
        groupCheck.checked;

    membersBox.hidden = !showMembers;

    if (!showMembers) {
        membersBox.querySelectorAll('input')
            .forEach(cb => cb.checked = false);
    }

});
            card.appendChild(membersBox);
            shareGroupsContainer.appendChild(card);
        });
    }
 
document.getElementById('memoryFamilyGroupsBtn')
    .addEventListener('click', async function(event) {

    event.preventDefault();
if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !sharePicker.isConnected ||
    !memoryPrivacySelect.isConnected ||
    !event.currentTarget.isConnected
) {
    return;
}
    const token = sessionStorage.getItem('sessionToken') || '';

    if (!token) {
        showMemoryMessage('Login Required', 'Please login again.');
        return;
    }

    const originalParent = sharePicker.parentNode;
    const originalNext = sharePicker.nextSibling;

    const overlay = document.createElement('div');
    overlay.className = 'memory-delete-overlay';

    const box = document.createElement('div');
box.className = 'memory-delete-box memory-family-groups-box';
    const heading = document.createElement('h3');
    heading.textContent = 'My Family Groups';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'memory-delete-confirm';
    closeBtn.textContent = 'Close';

    const closePopup = () => {
        sharePicker.hidden = true;
        originalParent.insertBefore(sharePicker, originalNext);
        overlay.remove();
    };

    closeBtn.onclick = closePopup;

    box.append(heading, sharePicker, closeBtn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    sharePicker.hidden = false;

    try {
        await loadMemoryShareOptions();
    } catch (error) {
        closePopup();
        showMemoryMessage('Family Groups', error.message);
    }
});

shareTypeOptions.forEach(option => {
    option.addEventListener('change', async () => {
       if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !option.isConnected ||
    !shareGroupsContainer.isConnected
) {
    return;
}
        updateMemoryVisibilityControls();
shareGroupsContainer.querySelectorAll('.memory-share-group').forEach(card => {
    const groupCheck = card.querySelector('.memory-share-group-check');
    const membersBox = card.querySelector('.memory-share-members');

    membersBox.hidden = !(
        selectedMemoryShareType === 'custom' &&
        groupCheck &&
        groupCheck.checked
    );
});
if (!['group', 'custom'].includes(option.value)) {
    return;
}

        try {
            await loadMemoryShareOptions();
       } catch (error) {

    if (
        !memoryCacheSessionToken ||
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !option.isConnected ||
        !option.checked ||
        !shareGroupsContainer.isConnected
    ) {
        return;
    }

    option.checked = false;
            updateMemoryVisibilityControls();
            showMemoryMessage('Sharing Options', error.message);
        }
    });
});

    // Sensitive Privacy and Family Sharing are mutually exclusive.
    // Selecting Sensitive clears the existing Family Sharing selections.
    memoryPrivacySelect.addEventListener('change', () => {
        if (memoryPrivacySelect.value === 'Sensitive') {
           shareTypeOptions.forEach(option => {
    option.checked = false;
});

document.getElementById('memoryShareNone').checked = true;

selectedMemoryShareType = '';

selectedFavouriteMembers = {};
selectedFavouriteListIds.clear();
selectedTrustedGroupIDs.clear();

updateMemoryVisibilityControls();
           shareGroupsContainer.querySelectorAll('input[type="checkbox"]')
                .forEach(cb => cb.checked = false);

            shareGroupsContainer.querySelectorAll('.memory-share-members')
                .forEach(el => el.hidden = true);
        }
    });
   document.getElementById('memoryForm').addEventListener('reset', () => {
    setTimeout(() => {

        if (
            !memoryCacheSessionToken ||
            sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
            !shareGroupsContainer.isConnected ||
            !memoryPrivacySelect.isConnected
        ) {
            return;
        }

        // మూడు Sharing Options‌ను Unselect చేయడం
        shareTypeOptions.forEach(option => {
    option.checked = false;
});

document.getElementById('memoryShareNone').checked = true;

selectedMemoryShareType = '';

selectedFavouriteMembers = {};
selectedFavouriteListIds.clear();
selectedTrustedGroupIDs.clear();

// Restore requested defaults after form reset.
        document.getElementById('memoryPriority').value = 'Low';
        memoryPrivacySelect.value = 'Normal';

        // Reset sharing controls.
        updateMemoryVisibilityControls();

        // పాత Member Selections అన్నీ Clear చేయడం
        shareGroupsContainer.querySelectorAll('input[type="checkbox"]')
            .forEach(cb => cb.checked = false);

        // Member Lists అన్నీ Hide చేయడం
        shareGroupsContainer.querySelectorAll('.memory-share-members')
            .forEach(el => el.hidden = true);

    }, 0);
});
  


// PHOTO SELECTION - MAX 2 (SLOTS 3-5 DISABLED)
const memoryPhotosInput = document.getElementById('memoryPhotos');
const memoryPhotoSlots = document.getElementById('memoryPhotoSlots');
const memoryPhotosCount = document.getElementById('memoryPhotosCount');

let selectedMemoryPhotos = [];

document.getElementById('memorySaveBtn').addEventListener('click', async () => {
    const saveBtn = document.getElementById('memorySaveBtn');
    // STEP 3: SAVE VALIDATION

if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !saveBtn ||
    !saveBtn.isConnected
) {
    return;
}
    const title = document.getElementById('memoryTitle').value.trim();
    const date = document.getElementById('memoryDate').value;
    const type = document.getElementById('memoryType').value;
    const category = document.getElementById('memoryCategory').value;

    // Mandatory Fields Validation
    if (!title || !date || !type || !category) {
        showMemoryMessage(
'Required Fields - Memory Type: ' + type,
           'Please Fill All the Mandatory Fields'
        );
        return;
    }

   // Memory Type Based Content Validation
const description =
    document.getElementById('memoryDescription').value.trim();

const hasPhotos = selectedMemoryPhotos.length > 0;
const hasVoices = selectedMemoryVoices.length > 0;

if (type === 'Text' && !description) {
    showMemoryMessage(
'Memory Type is :' + type,
       'Please enter Description.'
    );
    return;
}

if (type === 'Photo' && !hasPhotos) {
    showMemoryMessage(
'Memory Type is :' + type,
        'Please upload at least one Photo.'
    );
    return;
}

if (type === 'Voice' && !hasVoices) {
    showMemoryMessage(
'Memory Type is :' + type,
        'Please add at least one Voice Message.'
    );
    return;
}

if (type === 'Video') {
    showMemoryMessage(
        'Coming Soon',
        'Video uploads are temporarily unavailable. Please choose another Memory Type.'
    );
    return;
}

if (type === 'Mixed') {
    const hasVideos = selectedMemoryVideos.length > 0;

    const contentCount =
        (description ? 1 : 0) +
        (hasPhotos ? 1 : 0) +
        (hasVideos ? 1 : 0) +
        (hasVoices ? 1 : 0);

    if (contentCount < 2) {
        showMemoryMessage(
            'Mixed Memory',
            'Please provide at least two: Description, Photos, Videos, or Voice Messages.'
        );
        return;
    }
}
   const sessionToken =
    sessionStorage.getItem('sessionToken') || '';

if (!sessionToken) {
    showMemoryMessage('Login Required', 'Please login again.');
    return;
}

if (
    selectedMemoryShareType === 'favourites' &&
    (
        sessionToken !== memoryCacheSessionToken ||
window.memoryFavouritesCacheToken !== sessionToken ||
window.memoryFavouritesCacheVersion !== selectedFavouriteCacheVersion ||
!Array.isArray(window.memoryFavouritesDataCache) ||
selectedFavouriteListIds.size === 0
    )
) {
    showMemoryMessage(
        'Refresh Favourites',
        'Please open My Favourites and select members again.'
    );
    return;
}

try {

      const shareSelection = [];
const favouriteDetails = [];

if (selectedMemoryShareType === 'favourites') {
    selectedFavouriteListIds.forEach(listId => {
        const item = (window.memoryFavouritesDataCache || [])
            .find(list =>
                String(list.favouriteListId) === String(listId)
            );

        if (item) {
            favouriteDetails.push({
                favouriteListId: String(item.favouriteListId),
                listName: String(item.listName || ''),
               members: Array.from(
    new Map(
        (selectedFavouriteMembers[listId] || []).map(member => [
            JSON.stringify([
                String(member.familyId).trim(),
                String(member.userId).trim()
            ]),
            member
        ])
    ).values()
).map(member => {
    const group = (item.groups || []).find(
        g => String(g.familyId) === String(member.familyId)
    );

    const person =
    Number(item.sortOrder) === 2
        ? (item.privateMembers || []).find(
            m => String(m.userId) === String(member.userId)
        )
        : group
            ? (group.members || []).find(
                m => String(m.userId) === String(member.userId)
            )
            : null;

    return {
        familyId: String(member.familyId).trim(),
        userId: String(member.userId).trim(),
        memberName: person
            ? String(person.name || person.loginUserName || '')
            : ''
    };
})
            });
        }
    });
}
       
if (['group', 'custom'].includes(selectedMemoryShareType)) {

    shareGroupsContainer.querySelectorAll('.memory-share-group').forEach(card => {

        const groupCheck = card.querySelector('.memory-share-group-check');

        if (!groupCheck || !groupCheck.checked) return;

        const allMemberChecks = Array.from(
            card.querySelectorAll('.memory-share-member-check')
        );

        const first = allMemberChecks[0];

        const userIds = selectedMemoryShareType === 'group'
            ? allMemberChecks.map(cb => cb.value)
            : allMemberChecks
                .filter(cb => cb.checked)
                .map(cb => cb.value);

        if (userIds.length && first) {
            shareSelection.push({
                familyId: first.dataset.familyId,
                userIds: userIds
            });
        }
    });

    if (!shareSelection.length) {
        showMemoryMessage(
            'Select Members',
            selectedMemoryShareType === 'group'
                ? 'Please select at least one Family Group.'
                : 'Please select at least one member for Custom sharing.'
        );
        return;
    }
}

if (selectedMemoryShareType === 'favourites') {

    // Check whether at least one Favourite List is selected
    if (selectedFavouriteListIds.size === 0) {
        showMemoryMessage(
            'Select Favourite',
            'Please select at least one Favourite.'
        );
        return;
    }

    // Collect members from all selected Favourite Lists
    const selectedMembers = [];

    selectedFavouriteListIds.forEach(listId => {
        const members = selectedFavouriteMembers[listId] || [];
        selectedMembers.push(...members);
    });

    // Check whether selected Favourite Lists contain members
    if (selectedMembers.length === 0) {
        showMemoryMessage(
            'Empty Favourite',
            'Selected Favourite List is empty.'
        );
        return;
    }

    // Add selected members to shareSelection
    selectedMembers.forEach(member => {

        let group = shareSelection.find(
            item => String(item.familyId) === String(member.familyId)
        );

        if (!group) {
            group = {
                familyId: String(member.familyId),
                userIds: []
            };
            shareSelection.push(group);
        }

        if (!group.userIds.some(
            id => String(id) === String(member.userId)
        )) {
            group.userIds.push(String(member.userId));
        }

    });
}
       const body = new URLSearchParams({   
           action: 'saveMemory',
            sessionToken: sessionToken,
            title: title,
            memoryDate: document.getElementById('memoryDate').value,
            memoryType: document.getElementById('memoryType').value,
            category: document.getElementById('memoryCategory').value,
            memoryPlace: document.getElementById('memoryPlace').value,
            description: document.getElementById('memoryDescription').value,
            priority: document.getElementById('memoryPriority').value || 'Low',
            isSensitive: String(
                !selectedMemoryShareType &&
                memoryPrivacySelect.value === 'Sensitive'
            ),
           shareType: selectedMemoryShareType,
shareSelection: JSON.stringify(shareSelection),
favouriteDetails: JSON.stringify(favouriteDetails),

trustedGroupIDs: JSON.stringify(
    selectedMemoryShareType === 'favourites'
        ? Array.from(selectedTrustedGroupIDs)
        : []
)        });

       setMemoryBusy(true);
saveBtn.textContent = 'Saving...';
        // PHOTOS: Send compressed photos to Apps Script
if (selectedMemoryPhotos.length > 0) {

    saveBtn.textContent = 'Saving...';

    const photoFiles = selectedMemoryPhotos.slice(0, 2);

    for (let i = 0; i < photoFiles.length; i++) {

        const photoFile = photoFiles[i].file;

        const photoData = await new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(
                new Error('Unable to read Photo ' + (i + 1))
            );

            reader.readAsDataURL(photoFile);
        });

        body.append('photo' + (i + 1) + 'Data', photoData);
    }

    console.log('Compressed photos prepared:', photoFiles.length);
}

        // VIDEOS: retain the existing upload flow.
        if (selectedMemoryVideos.length > 0) {
            if (!googleAccessToken) {
                connectGoogleDrive();
                showMemoryMessage(
                    'Google Drive Permission',
                    'Please allow Google Drive access. After permission is granted, tap Save again.'
                );
                return;
            }

            if (!GOOGLE_DRIVE_FOLDER_ID) {
                throw new Error('Google Drive folder ID is missing.');
            }

saveBtn.textContent = 'Saving...';
            for (let i = 0; i < selectedMemoryVideos.length; i++) {
                const videoFile = selectedMemoryVideos[i].file;
                const videoUrl = await uploadMemoryVideoToDrive(videoFile);
                body.append('video' + (i + 1) + 'Url', videoUrl);
            }
        }
       // VOICE MESSAGE: Prepare recorded voice for Apps Script
if (selectedMemoryVoices.length > 0) {
saveBtn.textContent = 'Saving...';
    const voiceFile = selectedMemoryVoices[0].file;

    const voiceData = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(
            new Error('Unable to read Voice Message.')
        );

        reader.readAsDataURL(voiceFile);
    });

    body.append('voice1Data', voiceData);

    console.log('Voice Message prepared:', voiceFile.size, 'bytes');
}
      if (
    sessionStorage.getItem('sessionToken') !== sessionToken ||
    !saveBtn.isConnected
) {
    return;
}
        const response = await fetch(MEMORY_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: body
        });

const result = await response.json();

if (await window.handleExpiredSession(result, sessionToken)) {
    return;
}
if (
    sessionStorage.getItem('sessionToken') !== sessionToken ||
    !saveBtn.isConnected
) {
    return;
}

if (result.status !== 'success') {
    throw new Error(result.message || 'Memory save failed.');
}


console.log(
  'MEMORY SAVE TIMINGS:',
  result.timings
);

console.log(
  'TOTAL MEMORY SAVE TIME:',
  result.totalSaveSeconds,
  'seconds'
);

showMemoryMessage(
    'Success',
    'Memory saved successfully.'
);
document.getElementById('memoryForm').reset();

const dateInput = document.getElementById('memoryDate');
if (dateInput) {
    const today = new Date();
    dateInput.value =
        today.getFullYear() + '-' +
        String(today.getMonth() + 1).padStart(2, '0') + '-' +
        String(today.getDate()).padStart(2, '0');
}
} catch (error) {

    if (
        sessionStorage.getItem('sessionToken') !== sessionToken ||
        !saveBtn.isConnected
    ) {
        return;
    }

    console.error('Memory Save Error:', error);

    showMemoryMessage(
        'Save Failed',
        error.message || 'Unable to save Memory.'
    );

   } finally {

    if (
        sessionStorage.getItem('sessionToken') === sessionToken &&
        saveBtn.isConnected
    ) {
        setMemoryBusy(false);
        saveBtn.textContent = 'Save';
    }
}
});
   

async function compressMemoryPhoto(file) {

    const targetSize = 300 * 1024; // 300 KB

    if (file.size <= targetSize) {
        return file;
    }

    const image = new Image();
    const imageUrl = URL.createObjectURL(file);

    try {
        await new Promise((resolve, reject) => {
            image.onload = resolve;
            image.onerror = reject;
            image.src = imageUrl;
        });

        let width = image.naturalWidth;
        let height = image.naturalHeight;

        const maxDimension = 1920;

        if (Math.max(width, height) > maxDimension) {
            const scale = maxDimension / Math.max(width, height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
        }

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        while (true) {

            canvas.width = width;
            canvas.height = height;

            ctx.drawImage(image, 0, 0, width, height);

            for (let quality = 0.82; quality >= 0.45; quality -= 0.05) {

                const blob = await new Promise(resolve => {
                    canvas.toBlob(resolve, 'image/jpeg', quality);
                });

                if (blob && blob.size <= targetSize) {
                    return new File(
                        [blob],
                        file.name.replace(/\.[^/.]+$/, '') + '.jpg',
                        { type: 'image/jpeg' }
                    );
                }
            }

            if (Math.max(width, height) <= 900) {
                break;
            }

            width = Math.round(width * 0.85);
            height = Math.round(height * 0.85);
        }

        throw new Error('Photo could not be compressed within 300 KB.');

    } finally {
        URL.revokeObjectURL(imageUrl);
    }
}

   

// CUSTOM MEMORY MESSAGE WINDOW
function showMemoryMessage(title, message) {
    const overlay = document.createElement('div');
    overlay.className = 'memory-delete-overlay';

    if (title === 'Success') {
        overlay.classList.add('memory-success-overlay');
    }

    overlay.innerHTML = `
        <div class="memory-delete-box">
            <h3>${title}</h3>
            <p>${message}</p>
            <div class="memory-delete-actions">
                <button type="button"
                    class="memory-delete-confirm">OK</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    let closeTimer = null;

    function closeMessage() {
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }
        overlay.remove();
    }

    overlay.querySelector('.memory-delete-confirm').onclick =
        closeMessage;

    overlay.addEventListener('click', event => {
        if (event.target === overlay) {
            closeMessage();
        }
    });

    // Success message: auto close after 2 seconds
    if (title === 'Success') {
        closeTimer = setTimeout(closeMessage, 2000);
    }
}

   
function updateMemoryPhotoSlots() {
    memoryPhotoSlots.innerHTML = '';

    for (let i = 0; i < 5; i++) {
        const photo = selectedMemoryPhotos[i];
        const slot = document.createElement('div');

        slot.className = 'memory-photo-slot';
        if (i >= 2) {
            slot.classList.add('memory-slot-disabled');
            slot.style.opacity = '0.35';
            slot.style.cursor = 'not-allowed';
            slot.style.pointerEvents = 'none';
        }

        if (photo) {
            slot.innerHTML = `
                <img src="${photo.url}" alt="Selected photo">
                <button type="button"
                    class="memory-photo-remove"
                    data-remove-photo="${i}">×</button>
            `;
        } else {
            slot.innerHTML = `<span class="memory-photo-add">+</span>`;
            slot.dataset.empty = 'true';
        }

        memoryPhotoSlots.appendChild(slot);
    }

    memoryPhotosCount.textContent =
        `${selectedMemoryPhotos.length} photos selected`;
const clearPhotosBtn =
    document.getElementById('clearMemoryPhotos');

clearPhotosBtn.style.display =
    selectedMemoryPhotos.length > 0 ? 'inline-flex' : 'none';
    const transfer = new DataTransfer();

    selectedMemoryPhotos.forEach(photo => {
        transfer.items.add(photo.file);
    });

    memoryPhotosInput.files = transfer.files;
}

memoryPhotoSlots.addEventListener('click', event => {
   if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryPhotoSlots.isConnected
) {
    return;
}
    const removeButton = event.target.closest('[data-remove-photo]');

    if (removeButton) {
        const index = Number(removeButton.dataset.removePhoto);

        const overlay = document.createElement('div');
        overlay.className = 'memory-delete-overlay';

        overlay.innerHTML = `
            <div class="memory-delete-box">
                <h3>Delete Photo?</h3>
                <p>Are you sure you want to delete this photo?</p>

                <div class="memory-delete-actions">
                    <button type="button"
                        class="memory-delete-cancel">Cancel</button>

                    <button type="button"
                        class="memory-delete-confirm">Delete</button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.querySelector('.memory-delete-cancel').onclick = () => {
            overlay.remove();
        };

        overlay.querySelector('.memory-delete-confirm').onclick = () => {
           if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryPhotoSlots.isConnected ||
    !overlay.isConnected
) {
    overlay.remove();
    return;
}
            if (selectedMemoryPhotos[index]) {
                URL.revokeObjectURL(selectedMemoryPhotos[index].url);
                selectedMemoryPhotos.splice(index, 1);
                updateMemoryPhotoSlots();
            }

            overlay.remove();
        };

        overlay.addEventListener('click', event => {
            if (event.target === overlay) {
                overlay.remove();
            }
        });

        return;
    }

    const emptySlot = event.target.closest('[data-empty="true"]');

    if (emptySlot) {
        memoryPhotosInput.click();
    }
});

memoryPhotosInput.addEventListener('change', async () => {
if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryPhotoSlots.isConnected
) {
    return;
}
    const newFiles = Array.from(memoryPhotosInput.files);
    const remaining = 2 - selectedMemoryPhotos.length;

    if (newFiles.length > remaining) {
        showMemoryMessage(
            'Maximum Limit Reached',
            `You can select only ${remaining} more photos.`
        );
    }
const maxPhotoSize = 8 * 1024 * 1024;

const oversizedFiles = newFiles.filter(
    file => file.size > maxPhotoSize
);

if (oversizedFiles.length > 0) {
    showMemoryMessage(
        'Photo Size Limit',
        'Each photo must be 8 MB or less.'
    );

    memoryPhotosInput.value = '';
    return;
}
   const filesToAdd = newFiles.slice(0, remaining);

    memoryPhotosInput.disabled = true;
setMemoryBusy(true);
    try {
        for (const file of filesToAdd) {

            const compressedFile = await compressMemoryPhoto(file);
if (
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryPhotoSlots.isConnected
) {
    return;
}
            selectedMemoryPhotos.push({
                file: compressedFile,
                url: URL.createObjectURL(compressedFile)
            });
        }

        updateMemoryPhotoSlots();

  } catch (error) {

    if (
        sessionStorage.getItem('sessionToken') === memoryCacheSessionToken &&
        memoryPhotoSlots.isConnected
    ) {
        updateMemoryPhotoSlots();

        showMemoryMessage(
            'Photo Error',
            'Unable to process the selected photo.'
        );
    }

} finally {

    if (
        sessionStorage.getItem('sessionToken') === memoryCacheSessionToken &&
        memoryPhotoSlots.isConnected
    ) {
        memoryPhotosInput.disabled = false;
        setMemoryBusy(false);
    }
}
});
updateMemoryPhotoSlots();
document.getElementById('memoryForm').addEventListener('reset', () => {
    selectedMemoryPhotos.forEach(photo => {
        URL.revokeObjectURL(photo.url);
    });

    selectedMemoryPhotos = [];
    memoryPhotosInput.value = '';

    updateMemoryPhotoSlots();
   updateMemorySaveState();
});

// VIDEO SELECTION - MAX 1 (SLOTS 2-3 DISABLED)
const memoryVideosInput = document.getElementById('memoryVideos');
const memoryVideoSlots = document.getElementById('memoryVideoSlots');
const memoryVideosCount = document.getElementById('memoryVideosCount');

// Video uploads are temporarily disabled until upload performance is improved.
memoryVideosInput.disabled = true;
memoryVideoSlots.style.pointerEvents = 'none';
memoryVideoSlots.style.opacity = '0.45';
document.getElementById('clearMemoryVideos').disabled = true;
document.getElementById('clearMemoryVideos').style.display = 'none';

let selectedMemoryVideos = [];

function updateMemoryVideoSlots() {
    memoryVideoSlots.innerHTML = '';

    for (let i = 0; i < 3; i++) {
        const video = selectedMemoryVideos[i];
        const slot = document.createElement('div');

        slot.className = 'memory-video-slot memory-slot-disabled';
        // Keep all three Coming Soon boxes visually identical and non-interactive.
        slot.style.cursor = 'not-allowed';
        slot.style.pointerEvents = 'none';

        if (video) {
            slot.innerHTML = `
                <video src="${video.url}" muted playsinline></video>
                <button type="button"
                    class="memory-photo-remove"
                    data-remove-video="${i}">×</button>
            `;
        } else {
            slot.innerHTML = `<span class="memory-photo-add">+</span>`;
            slot.dataset.empty = 'true';
        }

        memoryVideoSlots.appendChild(slot);
    }

    memoryVideosCount.textContent =
        `${selectedMemoryVideos.length} videos selected`;
const clearVideosBtn =
    document.getElementById('clearMemoryVideos');

clearVideosBtn.style.display =
    selectedMemoryVideos.length > 0 ? 'inline-flex' : 'none';
    const transfer = new DataTransfer();

    selectedMemoryVideos.forEach(video => {
        transfer.items.add(video.file);
    });

    memoryVideosInput.files = transfer.files;
}

memoryVideoSlots.addEventListener('click', async event => {
   const removeButton = event.target.closest('[data-remove-video]');
    if (removeButton) {
        const index = Number(removeButton.dataset.removeVideo);
        const overlay = document.createElement('div');
        overlay.className = 'memory-delete-overlay';
        overlay.innerHTML = `
            <div class="memory-delete-box">
                <h3>Delete Video?</h3>
                <p>Are you sure you want to delete this video?</p>
                <div class="memory-delete-actions">
                    <button type="button"
                        class="memory-delete-cancel">Cancel</button>
                    <button type="button"
                        class="memory-delete-confirm">Delete</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.querySelector('.memory-delete-cancel').onclick = () => {
            overlay.remove();
        };

        overlay.querySelector('.memory-delete-confirm').onclick = () => {
            if (selectedMemoryVideos[index]) {
                URL.revokeObjectURL(selectedMemoryVideos[index].url);
                selectedMemoryVideos.splice(index, 1);
                updateMemoryVideoSlots();
            }

            overlay.remove();
        };

        overlay.addEventListener('click', event => {
            if (event.target === overlay) {
                overlay.remove();
            }
        });

        return;
    }

    const emptySlot = event.target.closest('[data-empty="true"]');

if (emptySlot) {

    let totalDuration = 0;

    for (const video of selectedMemoryVideos) {

        const url = video.url;

        const duration = await new Promise(resolve => {
            const tempVideo = document.createElement('video');

            tempVideo.preload = 'metadata';

            tempVideo.onloadedmetadata = () => {
                resolve(tempVideo.duration);
            };

            tempVideo.onerror = () => {
                resolve(0);
            };

            tempVideo.src = url;
        });

        totalDuration += duration;
    }

    if (totalDuration >= 600) {

        showMemoryMessage(
            'Maximum Duration Reached',
            'Only one video is allowed, with a maximum duration of 10 minutes.'
        );

        return;
    }

    memoryVideosInput.click();
}
});

memoryVideosInput.addEventListener('change', () => {
    const newFiles = Array.from(memoryVideosInput.files);
    const remaining = 1 - selectedMemoryVideos.length;

    if (newFiles.length > remaining) {
if (selectedMemoryVideos.length === 0) {
    showMemoryMessage(
        'Maximum Limit Reached',
        'You can select max 1 video only.'
    );
} else {
    showMemoryMessage(
        'Maximum Limit Reached',
        `You can select only ${remaining} more videos.`
    );
}    }

    newFiles.slice(0, remaining).forEach(file => {
        selectedMemoryVideos.push({
            file: file,
            url: URL.createObjectURL(file)
        });
    });

    updateMemoryVideoSlots();
});

updateMemoryVideoSlots();

document.getElementById('memoryForm').addEventListener('reset', () => {
    selectedMemoryVideos.forEach(video => {
        URL.revokeObjectURL(video.url);
    });

    selectedMemoryVideos = [];
    memoryVideosInput.value = '';

    updateMemoryVideoSlots();
});

// VOICE MESSAGE SELECTION - MAX 1 (VOICE SLOTS 2-3 DISABLED)

const memoryVoiceInput = document.getElementById('memoryVoice');
const memoryVoiceSlots = document.getElementById('memoryVoiceSlots');
const memoryVoiceCount = document.getElementById('memoryVoiceCount');
 
const GOOGLE_CLIENT_ID = "216923084943-pjo421a0hake4ml4qtem2rsn4teso9cf.apps.googleusercontent.com";
const GOOGLE_DRIVE_FOLDER_ID = "1qEYuDvWWkGY0FIRfvgQOnk7UdyzTkETo";
   let googleAccessToken = null;

const googleTokenClient = google.accounts.oauth2.initTokenClient({
  client_id: GOOGLE_CLIENT_ID,
  scope: "https://www.googleapis.com/auth/drive.file",
  callback: (response) => {
    if (response.access_token) {
      googleAccessToken = response.access_token;
      console.log("Google Drive connected successfully");
    } else {
      console.error("Google login failed", response);
    }
  }
});
  function connectGoogleDrive() {
  if (!window.google || !google.accounts || !google.accounts.oauth2) {
    alert("Google Login library is not loaded. Please refresh the page.");
    return;
  }

googleTokenClient.requestAccessToken({ prompt: '' });
  } 

async function uploadMemoryVideoToDrive(file) {
    if (!googleAccessToken) {
        throw new Error("Please connect Google Drive first.");
    }

    if (!GOOGLE_DRIVE_FOLDER_ID) {
        throw new Error("Google Drive folder ID is missing.");
    }

    const metadata = {
        name: file.name,
        mimeType: file.type,
        parents: [GOOGLE_DRIVE_FOLDER_ID]
    };

    const response = await fetch(
        "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable",
        {
            method: "POST",
            headers: {
                Authorization: "Bearer " + googleAccessToken,
                "Content-Type": "application/json; charset=UTF-8",
                "X-Upload-Content-Type": file.type,
                "X-Upload-Content-Length": String(file.size)
            },
            body: JSON.stringify(metadata)
        }
    );

    if (!response.ok) {
        throw new Error(
            "Google Drive upload session failed: " + response.status
        );
    }

    const uploadUrl = response.headers.get("Location");

    if (!uploadUrl) {
        throw new Error("Google Drive upload URL not received.");
    }

    const uploadResponse = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
            "Content-Type": file.type
        },
        body: file
    });

    if (!uploadResponse.ok) {
        throw new Error(
            "Video upload failed: " + uploadResponse.status
        );
    }

    const uploadedFile = await uploadResponse.json();

    return "https://drive.google.com/file/d/" +
        uploadedFile.id + "/view";
}

   // DESCRIPTION VOICE TO TEXT
const memoryDescription =
    document.getElementById('memoryDescription');

const clearMemoryDescriptionBtn =
    document.getElementById('clearMemoryDescription');

function updateMemoryDescriptionClearButton() {
    clearMemoryDescriptionBtn.style.setProperty(
        'display',
        memoryDescription.value.trim().length > 0
            ? 'inline-flex'
            : 'none',
        'important'
    );
}

document.getElementById('memoryForm')
    .addEventListener('reset', () => {
        setTimeout(updateMemoryDescriptionClearButton, 0);
    });

memoryDescription.addEventListener('input', () => {
    updateMemoryDescriptionClearButton();
});

memoryDescription.addEventListener('keyup', () => {
    updateMemoryDescriptionClearButton();
});
   updateMemoryDescriptionClearButton();
clearMemoryDescriptionBtn.addEventListener('click', () => {
   if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryDescription.isConnected
) {
    return;
}
    memoryDescription.value = '';
    updateMemoryDescriptionClearButton();
    memoryDescription.focus();
});

const memorySpeechBtn =
    document.getElementById('memorySpeechBtn');

const memorySpeechInputLang =
    document.getElementById('memorySpeechInputLang');

const memorySpeechOutputLang =
    document.getElementById('memorySpeechOutputLang');

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let memorySpeechRecognition = null;
let memorySpeechActive = false;
if (SpeechRecognition) {

    try {

        memorySpeechRecognition = new SpeechRecognition();

        memorySpeechRecognition.continuous = false;

        memorySpeechRecognition.interimResults = false;

    } catch (error) {

        memorySpeechRecognition = null;

        console.error(
            'Speech Recognition Initialization Error:',
            error
        );
    }
}

memorySpeechBtn.addEventListener('click', () => {

    if (
        !memoryCacheSessionToken ||
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryDescription.isConnected
    ) {
        return;
    }
       // iPhone: Use native keyboard dictation
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        memoryDescription.focus();
        return;
    }
    if (!memorySpeechRecognition) {
        showMemoryMessage(
            'Not Supported',
            'Please use Chrome browser for Voice to Text.'
        );
        return;
    }

    if (memorySpeechActive) {
        return;
    }

    memorySpeechRecognition.lang = memorySpeechInputLang.value;

    try {
        memorySpeechRecognition.start();
        memorySpeechActive = true;
    } catch (error) {
        memorySpeechActive = false;
        console.error('Speech Recognition Error:', error);
    }
});

if (memorySpeechRecognition) {

    memorySpeechRecognition.onend = () => {
        memorySpeechActive = false;
    };
}

if (memorySpeechRecognition) {

    memorySpeechRecognition.onerror = (event) => {

        memorySpeechActive = false;

        if (
            !memoryCacheSessionToken ||
            sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
            !memoryDescription.isConnected
        ) {
            return;
        }

        console.error('Microphone Error:', event.error);

        showMemoryMessage(
            'Microphone Error',
            'Error: ' + event.error
        );
    };
}
memorySpeechRecognition && (
    memorySpeechRecognition.onresult = async (event) => {

    const token = memoryCacheSessionToken;

    if (
        !token ||
        sessionStorage.getItem('sessionToken') !== token ||
        !memoryDescription.isConnected
    ) {
        return;
    }

    try {
            const spokenText =
                event.results[0][0].transcript;

            const f = (() => {
                try {
                    return JSON.parse(
                        localStorage.getItem('currentFamily') || '{}'
                    );
                } catch (_) {
                    return {};
                }
            })();

            const body = new URLSearchParams({
                action: 'translateMemorySpeech',
sessionToken: token,
               familyId: String(f.familyId || ''),
                text: spokenText,
                targetLanguage: memorySpeechOutputLang.value
            });

            const response = await fetch(MEMORY_API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body
            });

const result = await response.json();

if (await window.handleExpiredSession(result, token)) {
    return;
}

if (
    sessionStorage.getItem('sessionToken') !== token ||
    !memoryDescription.isConnected
) {
    return;
}
            if (result.status !== 'success') {
                throw new Error(
                    result.message || 'Translation failed.'
                );
            }

            memoryDescription.value +=
                (memoryDescription.value ? ' ' : '') +
                result.translatedText;
            updateMemoryDescriptionClearButton();

        } catch (error) {

    if (
        sessionStorage.getItem('sessionToken') !== token ||
        !memoryDescription.isConnected
    ) {
        return;
    }

    showMemoryMessage(
        'Translation Error',
        error.message || 'Unable to translate speech.'
    );
}
    }
);
   
let selectedMemoryVoices = [];
let memoryIsBusy = false;


function updateMemoryTypeFields() {
    const titleFilled =
        document.getElementById('memoryTitle').value.trim() !== '';

    const fields = [
        '.memory-description-field',
        '.memory-photo-field',
        '.memory-voice-field'
    ];

    fields.forEach(selector => {
        const field = document.querySelector(selector);
        if (!field) return;

        field.style.opacity = '1';
        field.style.pointerEvents =
            titleFilled ? 'auto' : 'none';
    });

    // Videos remain Coming Soon
    const videoField =
        document.querySelector('.memory-video-field');

    if (videoField) {
        videoField.style.opacity = '1';
        videoField.style.pointerEvents = 'none';
    }
}

function updateMemorySaveState() {
    const saveBtn = document.getElementById('memorySaveBtn');

    if (saveBtn) {
        saveBtn.disabled = memoryIsBusy;
    }
}
   // MEMORY PAGE BUSY LOCK
function setMemoryBusy(isBusy) {
memoryIsBusy = isBusy;
    const form = document.getElementById('memoryForm');
    if (!form) return;
const protectedFields = form.querySelectorAll(
    '.memory-description-field, .memory-photo-field'
);
protectedFields.forEach(field => {
    field.style.pointerEvents = isBusy ? 'none' : '';
});

if (!isBusy) {
    updateMemoryTypeFields();
}
    form.querySelectorAll('button, input, select, textarea')
        .forEach(el => {

            // Recording సమయంలో Stop button పనిచేయాలి
            if (el.classList.contains('memory-record-button')) {
                el.disabled = false;
                return;
            }
if (el.closest(
    '.memory-description-field, .memory-photo-field, .memory-voice-field'
)) {
    return;
}
            if (isBusy) {

                if (el.dataset.busyWasDisabled === undefined) {
                    el.dataset.busyWasDisabled =
                        el.disabled ? '1' : '0';
                }

                el.disabled = true;

            } else {

                if (el.dataset.busyWasDisabled !== undefined) {
                    el.disabled =
                        el.dataset.busyWasDisabled === '1';

                    delete el.dataset.busyWasDisabled;
                }
            }
        });

    if (isBusy) {
        document.getElementById('memorySaveBtn').disabled = true;
    } else {
        updateMemorySaveState();
    }
}
document.getElementById('memoryTitle')
    .addEventListener('input', () => {
        updateMemorySaveState();
        updateMemoryTypeFields();
    });
document.getElementById('memoryDate')
    .addEventListener('change', updateMemorySaveState);

document.getElementById('memoryType')
    .addEventListener('change', updateMemorySaveState);
   document.getElementById('memoryType')
    .addEventListener('change', updateMemoryTypeFields);

updateMemoryTypeFields();

document.getElementById('memoryCategory')
    .addEventListener('change', updateMemorySaveState);

document.getElementById('memoryDescription')
    .addEventListener('input', updateMemorySaveState);
function updateMemoryVoiceSlots() {
    memoryVoiceSlots.innerHTML = '';

    for (let i = 0; i < 4; i++) {
        const slot = document.createElement('div');
        slot.className = 'memory-voice-slot';

        // FOURTH BOX - RECORD BUTTON
        if (i === 3) {
            const recordDisabled = selectedMemoryVoices.length >= 1;
            if (recordDisabled) {
                slot.style.opacity = '0.35';
                slot.style.cursor = 'not-allowed';
            }

slot.innerHTML = `
    <button type="button" class="memory-record-button" ${recordDisabled ? 'disabled' : ''} style="${recordDisabled ? 'opacity:.35;cursor:not-allowed;' : ''}">
        <svg class="memory-mic-icon" viewBox="0 0 24 24"
             fill="none" stroke="currentColor"
             stroke-width="1.4" stroke-linecap="round"
             stroke-linejoin="round">
            <rect x="9" y="2" width="6" height="12" rx="3"/>
            <path d="M5 10a7 7 0 0 0 14 0"/>
            <path d="M12 17v5"/>
            <path d="M8 22h8"/>
        </svg>

        <span class="memory-record-timer"
              style="display:none;">00:00</span>

        <small class="memory-record-label"
               style="display:none;">Stop</small>
    </button>
`;


        } else if (i >= 1) {
            slot.classList.add('memory-slot-disabled');
            slot.style.opacity = '0.35';
            slot.style.cursor = 'not-allowed';
            slot.style.pointerEvents = 'none';
            slot.innerHTML = `<span class="memory-photo-add">—</span>`;

        } else if (selectedMemoryVoices[i]) {

            const audio = document.createElement('audio');
            audio.src = selectedMemoryVoices[i].url;
            audio.controls = true;
            slot.appendChild(audio);

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'memory-photo-remove';
            removeBtn.textContent = '×';

            removeBtn.onclick = (event) => {
                event.stopPropagation();
if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryVoiceSlots.isConnected ||
    !removeBtn.isConnected
) {
    return;
}
                const overlay = document.createElement('div');
                overlay.className = 'memory-delete-overlay';

                overlay.innerHTML = `
                    <div class="memory-delete-box">
                        <h3>Delete Voice Message?</h3>
                        <p>Are you sure you want to delete this voice message?</p>
                        <div class="memory-delete-actions">
                            <button type="button" class="memory-delete-cancel">Cancel</button>
                            <button type="button" class="memory-delete-confirm">Delete</button>
                        </div>
                    </div>
                `;

                document.body.appendChild(overlay);

                overlay.querySelector('.memory-delete-cancel').onclick = () => {
                    overlay.remove();
                };

                overlay.querySelector('.memory-delete-confirm').onclick = () => {
                   if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryVoiceSlots.isConnected ||
    !overlay.isConnected ||
    !selectedMemoryVoices[i]
) {
    overlay.remove();
    return;
}
                    URL.revokeObjectURL(selectedMemoryVoices[i].url);
                    selectedMemoryVoices.splice(i, 1);

                    const dt = new DataTransfer();
                    selectedMemoryVoices.forEach(item => {
                        dt.items.add(item.file);
                    });

                    memoryVoiceInput.files = dt.files;

updateMemoryVoiceSlots();
updateMemorySaveState();
overlay.remove();
                };
            };

            slot.appendChild(removeBtn);

        } else {
            slot.innerHTML = `<span class="memory-photo-add">+</span>`;

           slot.onclick = () => {

    if (
        memoryIsBusy ||
        !memoryCacheSessionToken ||
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryVoiceSlots.isConnected
    ) {
        return;
    }

    memoryVoiceInput.click();
};
        }

        memoryVoiceSlots.appendChild(slot);
    }

    memoryVoiceCount.textContent =
        `${selectedMemoryVoices.length} voice selected`;
   const clearVoicesBtn =
    document.getElementById('clearMemoryVoices');

clearVoicesBtn.style.display =
    selectedMemoryVoices.length > 0 ? 'inline-flex' : 'none';
}

memoryVoiceInput.addEventListener('change', () => {  
   const newFiles = Array.from(memoryVoiceInput.files);   
   const remaining = 1 - selectedMemoryVoices.length;  
   if (newFiles.length > remaining) {      
      if (selectedMemoryVoices.length === 0) {
         
            showMemoryMessage(          
               'Maximum Limit Reached',  
               'You can select only 1 voice message.'  
            );      
      } else {            showMemoryMessage(   
         'Maximum Limit Reached',
                `You can select only ${remaining}
                more voice messages.`        
      );       }    }  
   newFiles.slice(0, remaining).forEach(file => {  
      selectedMemoryVoices.push({           
         file: file,
            url: URL.createObjectURL(file)  
      });    });   
   const dt = new DataTransfer();  
   selectedMemoryVoices.forEach(item => dt.items.add(item.file));   
   memoryVoiceInput.files = dt.files;
updateMemoryVoiceSlots();
updateMemorySaveState();
});
   updateMemoryVoiceSlots();
   
// DIRECT VOICE RECORDING - TESTING 30 SECONDS

let memoryRecorder = null;
let memoryRecordingChunks = [];
let memoryRecordingStream = null;
let memoryRecordingTimer = null;
let memoryRecordingInterval = null;
let memoryRecordingStartTime = null;
   let memoryRecordingPending = false;
memoryVoiceSlots.addEventListener('click', async (event) => {

    if (
        !memoryCacheSessionToken ||
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryVoiceSlots.isConnected
    ) {
        return;
    }
    const recordButton = event.target.closest('.memory-record-button');
    if (!recordButton) return;

    // IF ALREADY RECORDING, STOP IT
    if (memoryRecorder && memoryRecorder.state === 'recording') {
        memoryRecorder.stop();
        return;
    }
if (
    memoryRecordingPending ||
    memoryRecorder ||
    memoryIsBusy
) {
    return;
}
    // ONLY ONE VOICE MESSAGE IS ALLOWED
    if (selectedMemoryVoices.length >= 1) {
        showMemoryMessage(
            'Maximum Limit Reached',
            'Only one voice message is allowed.'
        );
        return;
    }

   memoryRecordingPending = true;

try {

    setMemoryBusy(true);

    const recordingStream =
        await navigator.mediaDevices.getUserMedia({ audio: true });

    memoryRecordingPending = false;

    if (
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryVoiceSlots.isConnected
    ) {

        recordingStream.getTracks().forEach(track => track.stop());

        return;
    }

    memoryRecordingStream = recordingStream;

        memoryRecordingChunks = [];

        memoryRecorder = new MediaRecorder(memoryRecordingStream);
memoryRecorder.onerror = () => {

    clearTimeout(memoryRecordingTimer);
    clearInterval(memoryRecordingInterval);

    memoryRecordingTimer = null;
    memoryRecordingInterval = null;
    memoryRecordingStartTime = null;

    if (memoryRecorder) {
        memoryRecorder.onstop = null;
        memoryRecorder.ondataavailable = null;
        memoryRecorder.onerror = null;
    }

    if (memoryRecordingStream) {
        memoryRecordingStream.getTracks().forEach(track => {
            track.stop();
        });
    }

    memoryRecordingStream = null;
    memoryRecorder = null;
    memoryRecordingChunks = [];
    memoryRecordingPending = false;

    if (
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryVoiceSlots.isConnected
    ) {
        return;
    }

    updateMemoryVoiceSlots();
    setMemoryBusy(false);

    showMemoryMessage(
        'Recording Error',
        'Voice recording failed. Please try again.'
    );
};
        memoryRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                memoryRecordingChunks.push(event.data);
            }
        };

        memoryRecorder.onstop = () => {

            clearTimeout(memoryRecordingTimer);
    clearInterval(memoryRecordingInterval);
    memoryRecordingInterval = null;
           if (
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryVoiceSlots.isConnected
) {

    if (memoryRecordingStream) {
        memoryRecordingStream.getTracks().forEach(track => track.stop());
    }

    memoryRecordingStream = null;
    memoryRecorder = null;
    memoryRecordingChunks = [];

    return;
}
            const mimeType = memoryRecorder.mimeType || 'audio/webm';

            const audioBlob = new Blob(memoryRecordingChunks, {
                type: mimeType
            });

            const extension = mimeType.includes('mp4') ? 'mp4' : 'webm';

            const audioFile = new File(
                [audioBlob],
                `Voice_${Date.now()}.${extension}`,
                { type: mimeType }
            );

            if (audioFile.size > 0 && selectedMemoryVoices.length < 1) {

                selectedMemoryVoices.push({
                    file: audioFile,
                    url: URL.createObjectURL(audioFile)
                });

                const dt = new DataTransfer();

                selectedMemoryVoices.forEach(item => {
                    dt.items.add(item.file);
                });

               memoryVoiceInput.files = dt.files;

updateMemoryVoiceSlots();
updateMemorySaveState();
               const finalTimer =
    memoryVoiceSlots.querySelector('.memory-record-timer');

if (finalTimer) {
    finalTimer.style.display = 'block';

   finalTimer.style.display = 'none';
}
            }

            memoryRecordingStream.getTracks().forEach(track => {
                track.stop();
            });

            memoryRecordingStream = null;
            memoryRecorder = null;
            memoryRecordingChunks = [];
           memoryRecordingTimer = null;
memoryRecordingStartTime = null;
memoryRecordingPending = false;
           setMemoryBusy(false);
        };
setMemoryBusy(true);
        memoryRecorder.start();
// START RECORDING TIMER
memoryRecordingStartTime = Date.now();

const timerDisplay =
    memoryVoiceSlots.querySelector('.memory-record-timer');

if (timerDisplay) {
    timerDisplay.style.display = 'block';
    timerDisplay.textContent = '00:00';
}

memoryRecordingInterval = setInterval(() => {

    if (
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryVoiceSlots.isConnected
    ) {

        clearInterval(memoryRecordingInterval);
        clearTimeout(memoryRecordingTimer);

        if (memoryRecorder && memoryRecorder.state === 'recording') {
            memoryRecorder.stop();
        }

        return;
    }    const elapsed = Math.floor(
        (Date.now() - memoryRecordingStartTime) / 1000
    );

    const minutes = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const seconds = String(elapsed % 60).padStart(2, '0');

    const timer = memoryVoiceSlots.querySelector('.memory-record-timer');

    if (timer) {
        timer.textContent = `${minutes}:${seconds}`;
    }
}, 1000);
       
       recordButton.innerHTML = `
    <span class="memory-record-stop-square">■</span>
    <span class="memory-record-timer">00:00</span>
    <small class="memory-record-label">Stop</small>
`;
        // AUTOMATIC STOP AFTER 30 SECONDS
        memoryRecordingTimer = setTimeout(() => {
            if (memoryRecorder && memoryRecorder.state === 'recording') {
                memoryRecorder.stop();
            }
        }, 30000);

    } catch (error) {
if (memoryRecorder) {
    memoryRecorder.ondataavailable = null;
    memoryRecorder.onstop = null;
    memoryRecorder.onerror = null;
}
    clearTimeout(memoryRecordingTimer);
    clearInterval(memoryRecordingInterval);

    memoryRecordingTimer = null;
    memoryRecordingInterval = null;

    if (memoryRecordingStream) {
        memoryRecordingStream.getTracks().forEach(track => {
            track.stop();
        });
    }

    memoryRecordingStream = null;
    memoryRecorder = null;
    memoryRecordingChunks = [];
    memoryRecordingPending = false;

    if (
        sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
        !memoryVoiceSlots.isConnected
    ) {
        return;
    }

    updateMemoryVoiceSlots();
    setMemoryBusy(false);

    showMemoryMessage(
        'Microphone Error',
        'Unable to record voice. Please check microphone permissions.'
    );
}
});

   document.getElementById('memoryForm').addEventListener('reset', () => {  
      selectedMemoryVoices.forEach(voice => {        URL.revokeObjectURL(voice.url);    });    selectedMemoryVoices = [];
    memoryVoiceInput.value = '';    updateMemoryVoiceSlots();
});


// VIDEO DURATION VALIDATION
memoryVideosInput.addEventListener('change', async () => {
    const files = Array.from(memoryVideosInput.files);

    if (!files.length) return;

    let totalDuration = 0;

    for (const file of files) {
        const url = URL.createObjectURL(file);

        const duration = await new Promise(resolve => {
            const video = document.createElement('video');
            video.preload = 'metadata';

            video.onloadedmetadata = () => {
                const seconds = video.duration;
                URL.revokeObjectURL(url);
                resolve(seconds);
            };

            video.onerror = () => {
                URL.revokeObjectURL(url);
                resolve(NaN);
            };

            video.src = url;
        });

       
if (!Number.isFinite(duration)) {
    showMemoryMessage(
        'Invalid Video',
        'Unable to read video duration. Please select a valid video.'
    );
    clearMemoryVideos();
    return;
}


        if (duration > 600) {
            alert('Each video must not exceed 10 minutes.');
            clearMemoryVideos();
            return;
        }

        totalDuration += duration;
    }

    if (totalDuration > 600) {
        alert('Video duration must not exceed 10 minutes.');
        clearMemoryVideos();
        return;
    }
});

function clearMemoryVideos() {
    selectedMemoryVideos.forEach(video => {
        URL.revokeObjectURL(video.url);
    });

    selectedMemoryVideos = [];
    memoryVideosInput.value = '';

    updateMemoryVideoSlots();
}   

memoryVoiceInput.addEventListener('change', async () => {
    const files = Array.from(memoryVoiceInput.files);
    if (!files.length) return;
    for (const file of files) {
        const url = URL.createObjectURL(file);
        const duration = await new Promise(resolve => {
            const audio = document.createElement('audio');
            audio.preload = 'metadata';
            audio.onloadedmetadata = () => {
                const seconds = audio.duration;
                URL.revokeObjectURL(url);
                resolve(seconds);            };
            audio.onerror = () => {
                URL.revokeObjectURL(url);
                resolve(NaN);            };
            audio.src = url;        });
if (!Number.isFinite(duration)) {
    showMemoryMessage(        'Invalid Voice Message',
        'Unable to read voice message duration. Please select a valid audio file.'    );    clearMemoryVoices();    return;}
if (duration > 600) {    showMemoryMessage(        'Duration Limit Exceeded',        'Each voice message must not exceed 10 minutes.'    );    clearMemoryVoices();    return;}    }
});

function clearMemoryVoices() {
    selectedMemoryVoices.forEach(voice => {
        URL.revokeObjectURL(voice.url);
    });

    selectedMemoryVoices = [];
    memoryVoiceInput.value = '';

    updateMemoryVoiceSlots();
updateMemorySaveState();
}
   // CLEAR PHOTOS
document.getElementById('clearMemoryPhotos').addEventListener('click', () => {
   if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryPhotoSlots.isConnected
) {
    return;
}
    selectedMemoryPhotos.forEach(photo => {
        URL.revokeObjectURL(photo.url);
    });

    selectedMemoryPhotos = [];
    memoryPhotosInput.value = '';
    updateMemoryPhotoSlots();
});

// CLEAR VIDEOS
document.getElementById('clearMemoryVideos').addEventListener('click', () => {
    clearMemoryVideos();
});

// CLEAR VOICE MESSAGES
document.getElementById('clearMemoryVoices').addEventListener('click', () => {
   if (
    memoryIsBusy ||
    !memoryCacheSessionToken ||
    sessionStorage.getItem('sessionToken') !== memoryCacheSessionToken ||
    !memoryVoiceSlots.isConnected
) {
    return;
}
    clearMemoryVoices();
});
   
}



/* ADD MEMORY BUTTON CLICK */

document.addEventListener("click", function(event) {

    if (event.target.closest("#addMemoryBtn")) {

        openAddMemoryScreen();

    }

});

/* ==========================================================
   MEMORIES REPORTS + CUSTOM SEARCH
   Kept in memories.js so app.js only needs small route changes.
========================================================== */
async function loadSecureMemoryMedia(
    memoryId,
    fileId,
    sensitiveAccessToken = '',
    reportSessionToken = '',
    accessMode = 'normal',
    signal = undefined
) {

    const token =
        sessionStorage.getItem('sessionToken') || '';

    if (!token || token !== reportSessionToken) {
        throw new Error('Please login again.');
    }

    const params = new URLSearchParams({
    action: 'getMemoryMedia',
    sessionToken: token,
    memoryId: String(memoryId),
    fileId: String(fileId),
    reportAccess: accessMode,
    sensitiveAccessToken: sensitiveAccessToken
});

    const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzYblwgxrGFDF2MKhiWLvrlSLdJTIgQoplD0Z2-A_tLmwrdUPWsTqzOF9-txnug4DFLpg/exec",
        {
            method: 'POST',
            headers: {
                'Content-Type':
                    'application/x-www-form-urlencoded'
            },
body: params,
cache: 'no-store',
signal: signal
        }
    );

if (!response.ok) {

    throw new Error(
        'Unable to load memory media.'
    );

}

const result = await response.json();

if (
    sessionStorage.getItem('sessionToken') !== token
) {

    throw new Error('Login session changed.');

}
if (await window.handleExpiredSession(result, token)) {
    throw new Error('Login session expired.');
}
    if (result.code === 'SENSITIVE_REVERIFY_REQUIRED') {

        const error = new Error(
            result.message || 'Sensitive access expired.'
        );

        error.code = 'SENSITIVE_REVERIFY_REQUIRED';

        throw error;
    }

    if (
        result.status !== 'success' ||
        !result.data ||
        !result.mimeType
    ) {
        throw new Error(
            result.message || 'Media access denied.'
        );
    }

    if (sessionStorage.getItem('sessionToken') !== token) {
        throw new Error('Login session changed.');
    }

    const binary = atob(result.data);

    const bytes = Uint8Array.from(
        binary,
        char => char.charCodeAt(0)
    );

if (
    sessionStorage.getItem('sessionToken') !== token
) {

    throw new Error('Login session changed.');

}

return new Blob(
   [bytes],
        { type: result.mimeType }
    );
}
function memoryReportsStyleOnce() {
    if (document.getElementById('memoryReportsStyles')) return;
    const style = document.createElement('style');
    style.id = 'memoryReportsStyles';
    style.textContent = `
      .memory-report-page{max-width:1100px;margin:-52px auto 0;padding:0 8px 76px;box-sizing:border-box}.memory-report-page>.page-title{margin:5px 0 10px!important;padding:0!important}.memory-report-page>.expense-panel{margin-top:0!important}
      .memory-report-page .expense-panel{max-width:900px;margin:0 auto;padding:14px;background:#f0f7ff;border:1px solid #c4d4ff;border-radius:14px;box-sizing:border-box}
      .memory-report-page .expense-filter-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:12px!important;row-gap:10px!important;align-content:start}
      .memory-report-page .expense-field{display:flex;flex-direction:column;gap:2px!important;min-width:0;margin:0!important}
      .memory-report-page #memRptDescriptionField{grid-column:1/-1;width:100%;min-width:0}.memory-report-page #memRptDescriptionField input{width:100%;max-width:100%}
      .memory-report-page .expense-label{display:block;color:#2d5274;font-weight:400;font-size:12px;line-height:1.15;margin:0!important;white-space:normal}
      .memory-report-page input:not([type=checkbox]):not([type=hidden]),.memory-report-page select{display:block;width:100%;min-width:0;max-width:100%;height:40px!important;min-height:40px!important;padding:6px 9px;box-sizing:border-box;border:1px solid #9bb9d4;border-radius:8px;background:#fff;color:#222;font:inherit;font-size:14px}
      .memory-report-page .memory-period-label-row{display:flex;align-items:center;justify-content:space-between;gap:5px;width:100%;min-width:0}
      .memory-report-page .memory-period-context{text-align:right!important;justify-self:end!important}
      .memory-report-page .memory-period-controls{display:grid;grid-template-columns:minmax(0,38fr) minmax(0,62fr);width:100%;min-width:0;align-items:end;gap:0}
      .memory-report-page .memory-period-controls.is-full{grid-template-columns:minmax(0,1fr);height:40px}.memory-report-page .memory-period-controls.is-full .memory-period-value{display:none}
      .memory-report-page #memRptPeriod{width:100%;height:40px;min-width:0;padding:0 4px!important;text-align:center;text-align-last:center;appearance:none;background-image:none!important;border-radius:8px 0 0 8px;border-right:0}
.memory-report-page .memory-period-controls.is-full #memRptPeriod{
    border-radius:8px;
    border-right:1px solid #9bb9d4!important;
    text-align:left;
    text-align-last:left;
    padding:0 10px!important;
}
.memory-report-page .memory-period-value{position:relative;display:flex;align-items:center;justify-content:center;width:100%;min-width:0;height:40px;z-index:5}
      .memory-report-page .memory-period-trigger{display:flex;align-items:center;justify-content:center;width:100%;height:40px;min-width:0;margin:0;padding:0 3px;border:1px solid #9bb9d4;border-radius:0 8px 8px 0;background:#fff;color:#222;font:inherit;font-size:11px;line-height:1.1;white-space:normal;overflow:hidden;text-overflow:clip;cursor:pointer;box-sizing:border-box}
      .memory-report-page .memory-period-value input[type=number]{height:40px!important;text-align:center;border-radius:0 8px 8px 0!important;border-left:1px solid #9bb9d4!important}
      .memory-report-page .memory-period-picker{position:absolute;top:calc(100% + 6px);right:0;z-index:100000;width:290px;max-width:calc(100vw - 32px);padding:10px;border:1px solid #9bb9d4;border-radius:9px;background:#fff;color:#222;box-shadow:0 5px 18px rgba(0,0,0,.22);font-size:14px;text-align:center;box-sizing:border-box}
      .memory-report-page .memory-period-picker[hidden],.memory-report-page [hidden]{display:none!important}
      .memory-report-page .memory-picker-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
      .memory-report-page .memory-picker-header strong,.memory-report-page .memory-picker-title{flex:1;text-align:center;font-size:15px}.memory-report-page .memory-picker-title{padding:4px;border:0;background:transparent;color:#222;font-weight:700;box-shadow:none;cursor:pointer}
      .memory-report-page .memory-picker-nav{width:32px;height:30px;padding:0;border:1px solid #c4d4ff;border-radius:6px;background:#f0f7ff;color:#2d5274;font-size:18px;line-height:1;box-shadow:none}
      .memory-report-page .memory-calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}
      .memory-report-page .memory-calendar-weekday{padding:5px 0;color:#526b80;font-weight:700;font-size:12px}
      .memory-report-page .memory-calendar-day{height:32px;min-width:0;padding:0;border:0;border-radius:5px;background:#fff;color:#222;font-size:13px;box-shadow:none}
      .memory-report-page .memory-calendar-day.outside-month{color:#a4acb5}
      .memory-report-page .memory-calendar-day.today{outline:1px solid #2477c8}
      .memory-report-page .memory-calendar-day.selected{background:#2477c8;color:#fff;font-weight:700}
      .memory-report-page .memory-picker-footer{display:flex;gap:4px;margin-top:9px;padding-top:7px;border-top:1px solid #e2e8f0}
      .memory-report-page .memory-picker-action{flex:1;min-width:0;padding:5px 2px;border:0;border-radius:5px;background:transparent;color:#2477c8;font-size:12px;font-weight:600;white-space:nowrap;box-shadow:none}
      .memory-report-page .memory-month-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
      .memory-report-page .memory-month-choice{height:34px;padding:0 4px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;color:#222;font-size:13px;box-shadow:none}
      .memory-report-page .memory-month-choice.selected{background:#2477c8;border-color:#2477c8;color:#fff;font-weight:700}
      .memory-report-page .memory-check-field{grid-column:1/-1;display:flex;flex-direction:column;gap:7px;min-width:0}
      .memory-report-page #memRptMediaField{gap:0!important}
.memory-report-page #memRptMediaField .memory-check-row{
    display:flex;
    flex-wrap:nowrap;
    align-items:center;
    justify-content:space-between;
    gap:3px;
    width:100%;
    min-height:38px;
    padding:7px 6px;
    border:1px solid #9bb9d4;
    border-radius:8px;
    background:#fff;
    box-sizing:border-box
}
.memory-report-page .memory-check-row label{
    display:inline-flex;
    align-items:center;
    gap:3px;
    color:#2d5274;
    font-size:12px;
    white-space:nowrap
}
.memory-report-page .memory-check-row input[type=checkbox]{width:17px;height:17px;margin:0}
      .memory-report-page .memory-report-bottom-row{grid-column:1/-1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px;min-width:0}
      .memory-report-page .memory-report-bottom-row>.expense-field{min-width:0;width:100%}
      .memory-report-page .memory-report-bottom-row select{width:100%;min-width:0}
      .memory-report-page .memory-report-actions{position:fixed;left:0;right:0;bottom:0;transform:none;z-index:99999;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;margin:0;padding:0;background:#eaf8fc;box-sizing:border-box;border-top:0}
      .memory-report-page .memory-report-actions button{width:100%;min-width:0;height:44px;margin:0;padding:7px 4px;box-sizing:border-box;border:1.5px solid #4b9fe5!important;border-radius:9px!important;background:#fff!important;color:#2878b8!important;font-size:13px;font-weight:600;box-shadow:none!important}.memory-report-page .memory-report-actions #memRptGenerate{background:#4b9fe5!important;border-color:#4b9fe5!important;color:#fff!important}
.memory-report-page .memory-report-actions #memRptReset,
.memory-report-page .memory-report-actions #memRptBack,
.memory-report-page .memory-report-actions #memRptHome {
    background: transparent !important;
    background-color: transparent !important;
}
.memory-report-view #memoryReportOutput{width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow:visible!important}
      .memory-report-view .memory-report-table-scroll{display:block;width:100%;max-width:100%;overflow-x:scroll!important;overflow-y:hidden;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;box-sizing:border-box;scrollbar-width:auto;scrollbar-color:#8aa8c2 #edf3f8}
      .memory-report-view .memory-report-table-scroll::-webkit-scrollbar{height:10px}
      .memory-report-view .memory-report-table-scroll::-webkit-scrollbar-track{background:#edf3f8;border-radius:8px}
      .memory-report-view .memory-report-table-scroll::-webkit-scrollbar-thumb{background:#8aa8c2;border-radius:8px}
      .memory-report-view .memory-report-table-scroll table{width:max-content!important;min-width:100%!important;max-width:none!important}
.memory-report-view {
    padding-bottom: calc(85px + env(safe-area-inset-bottom, 0px)) !important;
    box-sizing: border-box !important;
}

.memory-report-view .expense-report-actions {
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    transform: none !important;
    z-index: 99999 !important;

    display: flex !important;
    align-items: stretch !important;
    justify-content: space-between !important;
    flex-wrap: nowrap !important;
    gap: 8px !important;

    width: 100% !important;
    max-width: none !important;
    margin: 0 !important;
    padding: 8px 8px calc(8px + env(safe-area-inset-bottom, 0px)) !important;

    background: #eaf8fc !important;
    box-sizing: border-box !important;
    overflow: visible !important;
    border-top: 1px solid #c4d4ff !important;
}
.memory-report-view .expense-report-actions>.expense-download-wrap,.memory-report-view .expense-report-actions>button{flex:1 1 0!important;width:0!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important}
      .memory-report-view .expense-report-actions>.expense-download-wrap>button{display:block!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}
      .memory-report-view #memoryDownloadBtn,.memory-report-view #memoryReportBack,.memory-report-view #memoryReportHome{height:42px!important;padding:8px 4px!important;border:1.5px solid #2477c8!important;border-radius:8px!important;background:transparent!important;background-color:transparent!important;color:#2477c8!important;font-size:13px!important;font-weight:600!important;box-shadow:none!important;white-space:nowrap!important}
      @media(max-width:600px){.memory-report-view .expense-report-actions{gap:6px!important}.memory-report-view #memoryDownloadBtn,.memory-report-view #memoryReportBack,.memory-report-view #memoryReportHome{font-size:12px!important;padding:7px 2px!important}}
      .memory-report-page #memRptMediaField{grid-row:auto!important;margin-top:6px!important}.memory-report-page .memory-report-bottom-row{grid-row:auto!important;margin-top:6px!important}.memory-report-page .memory-report-status{margin-top:12px;color:#245b91;text-align:center;font-size:13px}
      .memory-report-page .memory-custom-grid{row-gap:6px!important}
      .memory-report-page #memRptPeriodField {
    grid-row: 2 !important;
    grid-column: 2 !important;
    min-width: 0 !important;
}
.memory-report-page #memRptCategoryField {
    grid-row: 2 !important;
    grid-column: 1 !important;
    min-width: 0 !important;
}
.memory-report-page #memRptFromField {
    grid-row: 3 !important;
    grid-column: 1 !important;
    min-width: 0 !important;
}

.memory-report-page #memRptToField {
    grid-row: 3 !important;
    grid-column: 2 !important;
    min-width: 0 !important;
}
.memory-report-page #memRptFrom,
.memory-report-page #memRptTo {
    display: block !important;
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: 40px !important;
    min-height: 40px !important;
    max-height: 40px !important;
    box-sizing: border-box !important;
    margin: 0 !important;
    padding: 6px 9px !important;
    -webkit-appearance: none !important;
    appearance: none !important;
}
.memory-report-page #memRptTitleField {
    grid-row: 4 !important;
    grid-column: 1 !important;
    min-width: 0 !important;
}

.memory-report-page #memRptMemoryTypeField {
    grid-row: 4 !important;
    grid-column: 2 !important;
    min-width: 0 !important;
}
.memory-report-page #memRptPlaceField {
    grid-row: 5 !important;
    grid-column: 1 !important;
    min-width: 0 !important;
}

.memory-report-page #memRptPriorityField {
    grid-row: 5 !important;
    grid-column: 2 !important;
    min-width: 0 !important;
}
.memory-report-page #memRptDescriptionField {
    grid-row: 6 !important;
    grid-column: 1 / -1 !important;
    min-width: 0 !important;
}

.memory-report-page .memory-report-bottom-row {
    grid-row: 7 !important;
    grid-column: 1 / -1 !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
}
    .memory-report-page .memory-custom-grid #memRptFromField {
    grid-row: 2 !important;
    grid-column: 1 !important;
}

.memory-report-page .memory-custom-grid #memRptToField {
    grid-row: 2 !important;
    grid-column: 2 !important;
}

.memory-report-page .memory-custom-grid #memRptFrom,
.memory-report-page .memory-custom-grid #memRptTo {
    width: 100% !important;
    min-width: 0 !important;
    max-width: 100% !important;
    height: 40px !important;
    box-sizing: border-box !important;
}      .memory-report-page .memory-custom-grid .expense-field{gap:4px!important}
      @media(max-width:600px){.memory-report-page .expense-panel{padding:12px}.memory-report-page .expense-filter-grid{column-gap:8px!important;row-gap:7px!important}.memory-report-page .memory-period-picker{width:290px;max-width:calc(100vw - 28px);right:0;padding:9px}.memory-report-page .memory-calendar-day{height:34px}.memory-report-page .memory-period-trigger{font-size:11px}.memory-report-page .memory-report-actions{gap:6px}.memory-report-page .memory-report-actions button{font-size:12px;padding:6px 2px}}
    `;
    document.head.appendChild(style);
}

function memoryReportsFilterPageNew(
    backFunction,
    customSearch = false,
    accessMode = 'normal',
    mediaToReopen = null
) {    memoryReportsStyleOnce();
    const todayDate = new Date();
    const todayISO = `${todayDate.getFullYear()}-${String(todayDate.getMonth()+1).padStart(2,'0')}-${String(todayDate.getDate()).padStart(2,'0')}`;
    const todayYear = todayDate.getFullYear();
    const heading = customSearch ? 'Memories — Custom Search' : 'Memories Reports';

    showPage(`
      <div class="memory-report-page">
        <h2 class="page-title">${heading}</h2>
        <div class="expense-panel">
          <div class="expense-filter-grid ${customSearch ? 'memory-custom-grid' : ''}">
            <div class="expense-field">
              <label class="expense-label" for="memRptAccess">Report Category</label>
              <select id="memRptAccess">
                <option value="normal" ${accessMode === 'normal' ? 'selected' : ''}>Normal Reports</option>
                <option value="sensitive" ${accessMode === 'sensitive' ? 'selected' : ''}>Sensitive Reports</option>
                <option value="all" ${accessMode === 'all' ? 'selected' : ''}>All Reports</option>
              </select>
            </div>
            <div class="expense-field">
              <label class="expense-label" for="memRptType">Report Type</label>
              <select id="memRptType"><option value="Abstract" selected>Abstract</option><option value="Detailed">Detailed</option></select>
            </div>
           <div class="expense-field" id="memRptPeriodField">
  <div class="memory-period-label-row">
                <label class="expense-label" for="memRptPeriod">Report Period</label>
                <label class="expense-label memory-period-context" id="memRptPeriodContext">Today</label>
              </div>
              <div class="memory-period-controls" id="memRptPeriodControls">
                <select id="memRptPeriod"><option>Today</option><option>This Week</option><option>This Month</option><option>This Year</option><option>All</option><option>Daily</option><option>Weekly</option><option>Monthly</option><option>Yearly</option><option>Between</option></select>
                <div class="memory-period-value">
                  <button type="button" class="memory-period-trigger" id="memRptPeriodDisplay" aria-haspopup="dialog" aria-expanded="false">${todayDate.toLocaleDateString('en-GB')}</button>
                  <input type="hidden" id="memRptPeriodDate" value="${todayISO}">
                  <input type="hidden" id="memRptPeriodWeek" value="${todayISO}">
                  <input type="hidden" id="memRptPeriodMonth" value="${todayISO.slice(0,7)}">
                  <input type="number" id="memRptPeriodYear" min="1900" max="2100" value="${todayYear}" hidden>
                  <div class="memory-period-picker" id="memRptPeriodPicker" role="dialog" aria-label="Choose report period" hidden></div>
                </div>
              </div>
            </div>
            <div class="expense-field" id="memRptFromField">
    <label class="expense-label" for="memRptFrom">From Date</label>
    <input type="date" id="memRptFrom" disabled>
</div>

<div class="expense-field" id="memRptToField">
    <label class="expense-label" for="memRptTo">To Date</label>
    <input type="date" id="memRptTo" disabled>
</div>
            <div class="expense-field" id="memRptTitleField"><label class="expense-label" for="memRptTitle">Title</label><input type="search" id="memRptTitle" placeholder="Search Title"></div>
            <div class="expense-field" id="memRptMemoryTypeField"><label class="expense-label" for="memRptMemoryType">Memory Type</label><select id="memRptMemoryType"><option value="">All</option><option>Text</option><option>Photo</option><option>Video</option><option>Voice</option><option>Mixed</option></select></div>
            <div class="expense-field" id="memRptCategoryField"><label class="expense-label" for="memRptCategory">Category</label><select id="memRptCategory"><option value="">All</option><option>Family</option><option>Childhood</option><option>Birthdays</option><option>Festivals</option><option>Functions</option><option>Education</option><option>Trips</option><option>Achievements</option><option>Others</option></select></div>
            <div class="expense-field" id="memRptPlaceField"><label class="expense-label" for="memRptPlace">Memory Place</label><input type="search" id="memRptPlace" placeholder="Search Memory Place"></div>
            <div class="expense-field" id="memRptPriorityField"><label class="expense-label" for="memRptPriority">Priority</label><select id="memRptPriority"><option value="">All Priorities</option><option>High</option><option>Normal</option><option>Low</option></select></div>
            <div class="expense-field" id="memRptDescriptionField"><label class="expense-label" for="memRptDescription">Description</label><input type="search" id="memRptDescription" placeholder="Enter any part of Description"></div>
           

            <div class="memory-report-bottom-row">
              <div class="expense-field" id="memRptVisibleField">
                <label class="expense-label" for="memRptVisibleTo">Visible To</label>
                <select id="memRptVisibleTo">
                  <option value="groups">My Groups</option>
                  <option value="favourites">My Favourites</option>
                  <option value="all" selected>All</option>
                </select>
                <input type="checkbox" id="memRptGroups" checked hidden>
                <input type="checkbox" id="memRptFavourites" checked hidden>
              </div>
              <div class="expense-field" id="memRptColumnsField">
                <label class="expense-label" for="memRptColumns">Show Columns</label>
                <select id="memRptColumns"><option value="Limited" selected>Limited</option><option value="All">All</option></select>
              </div>
            </div>
            
          </div>
<div class="memory-report-actions">
    <button type="button" id="memRptGenerate">Show Report</button>
    <button type="button" id="memRptReset">Reset</button>
    <button type="button" id="memRptBack">← Back</button>
    <button type="button" id="memRptHome">⌂ Home</button>
</div>
<div id="memRptStatus" class="memory-report-status" role="status" aria-live="polite"></div>
        </div>
        <div id="memRptResults"></div>
      </div>
    `);

    const $ = id => document.getElementById(id);
    const type = $('memRptType');
    const period = $('memRptPeriod');
    const periodControls = $('memRptPeriodControls');
   const periodField = $('memRptPeriodField');

if (customSearch) {
    periodField.style.display = 'none';
}
    const periodDisplay = $('memRptPeriodDisplay');
    const periodPicker = $('memRptPeriodPicker');
    const periodContext = $('memRptPeriodContext');
    const columnsField = $('memRptColumnsField');
    const visibleTo = $('memRptVisibleTo');

    const accessSelect = $('memRptAccess');
    accessSelect.addEventListener('change', () => {
      const nextMode = accessSelect.value;
      // Dropdown selection only changes the report mode. Passcode is requested
      // later, only when the user presses Show Report.
      memoryReportsFilterPageNew(backFunction, nextMode === 'custom', nextMode);
    });

    visibleTo.addEventListener('change',()=>{
      $('memRptGroups').checked = visibleTo.value==='groups' || visibleTo.value==='all';
      $('memRptFavourites').checked = visibleTo.value==='favourites' || visibleTo.value==='all';
    });
    const parseDate = value => { const m=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})$/); return m?new Date(+m[1],+m[2]-1,+m[3]):new Date(); };
    const iso = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
    const displayDate = value => { const d=parseDate(value); return `${String(d.getDate()).padStart(2,'0')}-${String(d.getMonth()+1).padStart(2,'0')}-${d.getFullYear()}`; };
    const monday = value => { const d=parseDate(value); d.setDate(d.getDate()-((d.getDay()+6)%7)); return d; };
    const currentMonthStart = new Date(todayYear,todayDate.getMonth(),1);
    const currentWeekStart = monday(todayISO);
    const clampPickerMonth = () => { if(pickerMonth>currentMonthStart) pickerMonth=new Date(currentMonthStart); };

    let pickerMonth = new Date(todayYear,todayDate.getMonth(),1);
    let pickerMode = 'calendar';
    const closePicker = () => { periodPicker.hidden=true; periodDisplay.setAttribute('aria-expanded','false'); };
    const updatePeriodDisplay = () => {
const p=period.value; let text='',caption='';

const isBetween = p === 'Between';

const fromInput = $('memRptFrom');
const toInput = $('memRptTo');

[fromInput, toInput].forEach(input => {
    if (!input) return;

    input.disabled = !isBetween;

    input.style.setProperty(
        'background-color',
        isBetween ? '#ffffff' : '#eaf4ff',
        'important'
    );

    input.style.setProperty(
        'opacity', '1', 'important'
    );

    if (!isBetween) {
        input.value = '';
    }
});
       if(p==='Date') { const v=$('memRptPeriodDate').value||todayISO; text=displayDate(v); const diff=Math.round((parseDate(v)-parseDate(todayISO))/86400000); caption=diff===0?'Today':diff===-1?'Yesterday':diff===1?'Tomorrow':''; }
      else if(p==='Week') { const v=$('memRptPeriodWeek').value||todayISO; const start=monday(v),end=new Date(start);end.setDate(start.getDate()+6);text=`${displayDate(iso(start))} – ${displayDate(iso(end))}`;caption=iso(start)===iso(monday(todayISO))?'This Week':''; }
      else if(p==='Month') { const v=$('memRptPeriodMonth').value||todayISO.slice(0,7); const [y,m]=v.split('-').map(Number);text=new Date(y,m-1,1).toLocaleDateString('en-US',{month:'short',year:'numeric'});caption=v===todayISO.slice(0,7)?'This Month':''; }
      else if(p==='Year') { text=$('memRptPeriodYear').value||todayYear;caption=Number(text)===todayYear?'This Year':''; }
      else if(['Today','This Week','This Month','This Year'].includes(p)){text=p;caption='';}
      else { text=p==='All'?'All':`Group by ${p}`;caption=''; }
      if(p==='Week'){const parts=text.split(' – ');periodDisplay.innerHTML=`<span>${parts[0]}<br>– ${parts[1]||''}</span>`;}else{periodDisplay.textContent=text;}periodContext.textContent=caption;
      const hasValue=['Date','Week','Month','Year'].includes(p);periodControls.classList.toggle('has-value',hasValue);periodControls.classList.toggle('is-full',!hasValue);
      periodDisplay.hidden=!(p==='Date'||p==='Week'||p==='Month');$('memRptPeriodYear').hidden=p!=='Year';
    };
    const renderCalendar = () => {
      pickerMode='calendar';const y=pickerMonth.getFullYear(),m=pickerMonth.getMonth();
      const first=new Date(y,m,1),start=new Date(y,m,1);start.setDate(1-((first.getDay()+6)%7));
      let html=`<div class="memory-picker-header"><button type="button" class="memory-picker-nav" data-move="-1">‹</button><button type="button" class="memory-picker-title" data-action="years">${pickerMonth.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</button><button type="button" class="memory-picker-nav" data-move="1" ${y===todayYear&&m>=todayDate.getMonth()?'disabled':''}>›</button></div><div class="memory-calendar-grid">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span class="memory-calendar-weekday">${d}</span>`).join('')}`;
      for(let i=0;i<42;i++){
        const d=new Date(start);d.setDate(start.getDate()+i);const value=iso(d);
        const selected=period.value==='Week'?iso(monday($('memRptPeriodWeek').value||todayISO))===iso(monday(value)):($('memRptPeriodDate').value||todayISO)===value;
        const future=period.value==='Week'?monday(value)>currentWeekStart:d>todayDate;
        html+=`<button type="button" class="memory-calendar-day ${d.getMonth()!==m?'outside-month':''} ${value===todayISO?'today':''} ${selected?'selected':''}" data-date="${value}" ${future?'disabled':''}>${d.getDate()}</button>`;
      }
      const quickActions = period.value==='Week'
        ? `<button type="button" class="memory-picker-action" data-action="this-week">This Week</button><button type="button" class="memory-picker-action" data-action="last-week">Last Week</button>`
        : `<button type="button" class="memory-picker-action" data-action="today">Today</button><button type="button" class="memory-picker-action" data-action="yesterday">Yesterday</button>`;
      html+=`</div><div class="memory-picker-footer">${quickActions}<button type="button" class="memory-picker-action" data-action="close">Close</button></div>`;
      periodPicker.innerHTML=html;
    };
    const renderMonths = () => {
      pickerMode='months';const y=pickerMonth.getFullYear();const names=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];const current=$('memRptPeriodMonth').value||todayISO.slice(0,7);
      periodPicker.innerHTML=`<div class="memory-picker-header"><button type="button" class="memory-picker-nav" data-year="-1">‹</button><button type="button" class="memory-picker-title" data-action="years">${y}</button><button type="button" class="memory-picker-nav" data-year="1" ${y>=todayYear?'disabled':''}>›</button></div><div class="memory-month-grid">${names.map((name,i)=>{const future=y>todayYear||(y===todayYear&&i>todayDate.getMonth());return `<button type="button" class="memory-month-choice ${current===`${y}-${String(i+1).padStart(2,'0')}`?'selected':''}" data-month="${String(i+1).padStart(2,'0')}" ${future?'disabled':''}>${name}</button>`;}).join('')}</div><div class="memory-picker-footer"><button type="button" class="memory-picker-action" data-action="this-month">This Month</button><button type="button" class="memory-picker-action" data-action="previous-month">Previous Month</button><button type="button" class="memory-picker-action" data-action="close">Close</button></div>`;
    };
    const renderYears = () => {
      pickerMode='years';const base=Math.floor(pickerMonth.getFullYear()/12)*12;
      let html=`<div class="memory-picker-header"><button type="button" class="memory-picker-nav" data-years="-12">‹</button><strong>${base}–${base+11}</strong><button type="button" class="memory-picker-nav" data-years="12" ${base+11>=todayYear?'disabled':''}>›</button></div><div class="memory-month-grid">`;
      for(let y=base;y<base+12;y++){html+=`<button type="button" class="memory-month-choice ${y===pickerMonth.getFullYear()?'selected':''}" data-pick-year="${y}" ${y>todayYear?'disabled':''}>${y}</button>`;}
      html+='</div><div class="memory-picker-footer"><button type="button" class="memory-picker-action" data-action="close">Close</button></div>';periodPicker.innerHTML=html;
    };
    const openPicker = () => { const v=period.value;const current=v==='Month'?($('memRptPeriodMonth').value||todayISO.slice(0,7)+'-01'):v==='Week'?($('memRptPeriodWeek').value||todayISO):($('memRptPeriodDate').value||todayISO);pickerMonth=parseDate(current);pickerMonth.setDate(1);clampPickerMonth();if(v==='Month')renderMonths();else renderCalendar();periodPicker.hidden=false;periodDisplay.setAttribute('aria-expanded','true'); };
    periodDisplay.onclick=()=>periodPicker.hidden?openPicker():closePicker();
    periodPicker.addEventListener('click',event=>{
      const btn=event.target.closest('button');
      if(!btn || btn.disabled) return;
      event.preventDefault();
      event.stopPropagation();

      if(btn.hasAttribute('data-move')){
        const move=Number(btn.getAttribute('data-move'));
        pickerMonth.setMonth(pickerMonth.getMonth()+move);
        clampPickerMonth();
        renderCalendar();
        return;
      }
      if(btn.hasAttribute('data-years')){
        const move=Number(btn.getAttribute('data-years'));
        pickerMonth.setFullYear(pickerMonth.getFullYear()+move);
        clampPickerMonth();
        renderYears();
        return;
      }
      if(btn.hasAttribute('data-year')){
        const move=Number(btn.getAttribute('data-year'));
        pickerMonth.setFullYear(Math.min(todayYear,pickerMonth.getFullYear()+move));
        clampPickerMonth();
        renderMonths();
        return;
      }
      if(btn.dataset.action==='years'){renderYears();return;}
      if(btn.hasAttribute('data-pick-year')){
        pickerMonth.setFullYear(Math.min(Number(btn.getAttribute('data-pick-year')),todayYear));
        clampPickerMonth();
        if(period.value==='Month') renderMonths(); else renderCalendar();
        return;
      }
      if(btn.dataset.action==='close'){closePicker();return;}
      if(btn.dataset.action==='today' || btn.dataset.action==='this-week'){
        $('memRptPeriodDate').value=todayISO;
        $('memRptPeriodWeek').value=todayISO;
        pickerMonth=new Date(todayYear,todayDate.getMonth(),1);
        updatePeriodDisplay();closePicker();return;
      }
      if(btn.dataset.action==='yesterday'){
        const d=new Date(todayDate);d.setDate(d.getDate()-1);
        $('memRptPeriodDate').value=iso(d);
        pickerMonth=new Date(d.getFullYear(),d.getMonth(),1);
        updatePeriodDisplay();closePicker();return;
      }
      if(btn.dataset.action==='last-week'){
        const d=new Date(currentWeekStart);d.setDate(d.getDate()-7);
        $('memRptPeriodWeek').value=iso(d);
        pickerMonth=new Date(d.getFullYear(),d.getMonth(),1);
        updatePeriodDisplay();closePicker();return;
      }
      if(btn.dataset.action==='this-month'){
        $('memRptPeriodMonth').value=todayISO.slice(0,7);
        pickerMonth=new Date(todayYear,todayDate.getMonth(),1);
        updatePeriodDisplay();closePicker();return;
      }
      if(btn.dataset.action==='previous-month'){
        const d=new Date(todayYear,todayDate.getMonth()-1,1);
        $('memRptPeriodMonth').value=iso(d).slice(0,7);
        pickerMonth=new Date(d.getFullYear(),d.getMonth(),1);
        updatePeriodDisplay();closePicker();return;
      }
      if(btn.dataset.date){
        const chosen=parseDate(btn.dataset.date);
        if(chosen>todayDate || (period.value==='Week' && monday(btn.dataset.date)>currentWeekStart)) return;
        if(period.value==='Week') $('memRptPeriodWeek').value=btn.dataset.date;
        else $('memRptPeriodDate').value=btn.dataset.date;
        updatePeriodDisplay();closePicker();return;
      }
      if(btn.dataset.month){
        const mm=Number(btn.dataset.month)-1;
        if(pickerMonth.getFullYear()>todayYear || (pickerMonth.getFullYear()===todayYear && mm>todayDate.getMonth())) return;
        $('memRptPeriodMonth').value=`${pickerMonth.getFullYear()}-${btn.dataset.month}`;
        updatePeriodDisplay();closePicker();
      }
    });
    period.onchange=()=>{closePicker();if(period.value==='Year')$('memRptPeriodYear').value=Math.min(Number($('memRptPeriodYear').value)||todayYear,todayYear);updatePeriodDisplay();};
    $('memRptPeriodYear').max=String(todayYear);
    $('memRptPeriodYear').addEventListener('change',()=>{const y=Math.min(todayYear,Math.max(1900,Number($('memRptPeriodYear').value)||todayYear));$('memRptPeriodYear').value=String(y);updatePeriodDisplay();});
  // Media Type - All checkbox selection control
const mediaChecks = Array.from(
    document.querySelectorAll('input[name="memRptMedia"]')
);

const allMediaCheck = mediaChecks.find(cb => cb.value === 'All');

mediaChecks.forEach(cb => {
    cb.addEventListener('change', () => {
        if (cb.value === 'All' && cb.checked) {
            // All select చేస్తే మిగిలినవి deselect
            mediaChecks.forEach(item => {
                if (item.value !== 'All') item.checked = false;
            });
        } 
        else if (cb.value !== 'All' && cb.checked) {
            // విడిగా ఏదైనా select చేస్తే All deselect
            allMediaCheck.checked = false;
        }
    });
});
   const updateReportPeriods=()=>{
     const choices=type.value==='Abstract'
    ? ['Today','This Week','This Month','This Year','All','Daily','Weekly','Monthly','Yearly','Between']
    : ['Date','Week','Month','Year','All','Between'];
      const previous=period.value;
      period.innerHTML=choices.map(v=>`<option value="${v}">${v}</option>`).join('');
      period.value=choices.includes(previous)?previous:(type.value==='Abstract'?'Today':'Date');
columnsField.hidden = false;

const columnsSelect = $('memRptColumns');
const isDetailed = type.value === 'Detailed';

columnsSelect.disabled = !isDetailed;

columnsSelect.style.setProperty(
    'background-color',
    isDetailed ? '#ffffff' : '#eaf4ff',
    'important'
);

columnsSelect.style.setProperty(
    'opacity', '1', 'important'
);
      updatePeriodDisplay();
    };
    type.onchange=updateReportPeriods;
    updateReportPeriods();
    document.addEventListener('click',event=>{if(!periodPicker.hidden&&!event.target.closest('#memRptPeriodPicker')&&!event.target.closest('#memRptPeriodDisplay'))closePicker();},{once:false});
   $('memRptReset').onclick = () => {
    memoryReportsFilterPageNew(
        backFunction,
        customSearch,
        accessMode
    );
};
   $('memRptBack').onclick=backFunction;
    $('memRptHome').onclick=()=>{ if(typeof showHome==='function') showHome(); }; 
    $('memRptGenerate').onclick=async()=>{
const requiresSensitiveAccess =
    accessMode === 'sensitive' ||
    accessMode === 'all';

const verifiedAccess =
    window.memoryReportVerifiedAccess;

if (
    requiresSensitiveAccess &&
    (
        !verifiedAccess ||
        verifiedAccess.mode !== accessMode ||
        !verifiedAccess.token ||
        verifiedAccess.sessionToken !==
            sessionStorage.getItem('sessionToken') ||
        Date.now() >= verifiedAccess.expiresAt
    )
) {

    window.memoryReportVerifiedAccess = null;
   // Preserve the selected filters while the existing passcode screen is shown.
        const savedFields = {};
        document.querySelectorAll('.memory-report-page input, .memory-report-page select').forEach(el => {
          if (!el.id) return;
          savedFields[el.id] = el.type === 'checkbox' ? el.checked : el.value;
        });
   const verificationSessionToken =
    sessionStorage.getItem('sessionToken');

let verificationConsumed = false;

let reportVerificationInput = null;

function consumeReportVerification() {

    if (
        verificationConsumed ||
        !verificationSessionToken ||
        sessionStorage.getItem('sessionToken')
            !== verificationSessionToken ||
        !reportVerificationInput ||
        !reportVerificationInput.isConnected ||
        document.getElementById('reportPassCode')
            !== reportVerificationInput
    ) {

        return false;

    }

    verificationConsumed = true;

    return true;

}
        openSensitive(
          'Memory',
          accessMode === 'sensitive' ? 'Sensitive Reports' : 'All Reports',
() => {

    if (!consumeReportVerification()) return;

    memoryReportsFilterPageNew(
        backFunction,
        customSearch,
        accessMode
    );

},    
(sensitiveAccessToken) => {

    if (
        !sensitiveAccessToken ||
        !consumeReportVerification()
    ) {
        return;
    }
    window.memoryReportVerifiedAccess = {
        mode: accessMode,
        token: sensitiveAccessToken,
        sessionToken:
            sessionStorage.getItem('sessionToken'),
        expiresAt: Date.now() + 290000
    };
memoryReportsFilterPageNew(
    backFunction,
    customSearch,
    accessMode,
    mediaToReopen
);             const restoredType =
    document.getElementById('memRptType');

if (restoredType && savedFields.memRptType) {

    restoredType.value = savedFields.memRptType;

    restoredType.dispatchEvent(new Event('change'));
}
            Object.entries(savedFields).forEach(([id, value]) => {
              const el = document.getElementById(id);
              if (!el) return;
              if (el.type === 'checkbox') el.checked = value;
              else el.value = value;
            });
            const visibleSelect = document.getElementById('memRptVisibleTo');
            if (visibleSelect) visibleSelect.dispatchEvent(new Event('change'));
            const restoredPeriod =
    document.getElementById('memRptPeriod');

if (restoredPeriod) {

    restoredPeriod.dispatchEvent(new Event('change'));
}
const generateBtn =
    document.getElementById('memRptGenerate');

const filterPage =
    generateBtn?.closest('.memory-report-page');

if (
    !filterPage ||
    !generateBtn.isConnected ||
    sessionStorage.getItem('sessionToken') !==
        verificationSessionToken
) {
    return;
}

const loadingPage = document.createElement('div');

loadingPage.className = 'memory-report-page';

loadingPage.innerHTML = `
    <h2 class="page-title">Memories Reports</h2>
    <div class="expense-panel">
        <div class="memory-report-status"
             role="status"
             aria-live="polite"
             style="margin:0;">
            Loading Memories Reports... Please wait.
        </div>
    </div>
`;

filterPage.style.setProperty(
    'display', 'none', 'important'
);

filterPage.after(loadingPage);

generateBtn.onclick()
    .catch(error => {

        const status =
            filterPage.querySelector('#memRptStatus');

        if (status) {
            status.textContent =
                error.message || 'Unable to load Memories.';
        }

    })
    .finally(() => {

        loadingPage.remove();

        if (filterPage.isConnected) {
            filterPage.style.removeProperty('display');
        }

    });

}
       );

reportVerificationInput =
    document.getElementById('reportPassCode');

return;
      }
      let sensitiveAccessToken =
    requiresSensitiveAccess
        ? String(verifiedAccess?.token || '')
        : '';
const savedMediaReportFields = {};

document.querySelectorAll(
    '.memory-report-page input, .memory-report-page select'
).forEach(el => {

    if (!el.id) return;

    savedMediaReportFields[el.id] =
        el.type === 'checkbox'
            ? el.checked
            : el.value;

});
window.memoryReportVerifiedAccess = null;
      const token=sessionStorage.getItem('sessionToken')||'';
      if(!token){showMessage('Please login again.','warning',3000);return;}
      const from=$('memRptFrom')?.value||'',to=$('memRptTo')?.value||'';
const isBetween = $('memRptPeriod').value === 'Between';

if (isBetween && (!from || !to)) {
    showMessage(
        'Please select From Date and To Date.',
        'warning',
        3000
    );
    return;
}

if (isBetween && from > to) {
    showMessage(
        'From Date cannot be later than To Date.',
        'warning',
        3000
    );
    return;
}
       const filters={reportAccess:accessMode,reportType:type.value,periodDate:$('memRptPeriodDate').value,periodWeek:$('memRptPeriodWeek').value,
                     periodMonth:$('memRptPeriodMonth').value,periodYear:$('memRptPeriodYear').value,fromDate:isBetween?from:'',toDate:isBetween?to:'',
                     title:$('memRptTitle').value.trim(),memoryType:$('memRptMemoryType').value,category:$('memRptCategory').value,place:$('memRptPlace').value.trim(),priority:$('memRptPriority').value,
mediaTypes:['All'],
                     myGroups:$('memRptGroups').checked,favourites:$('memRptFavourites').checked,visibleTo:$('memRptVisibleTo').value,
                     description:$('memRptDescription').value.trim(),columns:$('memRptColumns').value,customSearch};
      const status=$('memRptStatus'),resultBox=$('memRptResults'),
         run=$('memRptGenerate');run.disabled=true;status.textContent='Loading Memories Reports...';
      try{
        const api='https://script.google.com/macros/s/AKfycbzYblwgxrGFDF2MKhiWLvrlSLdJTIgQoplD0Z2-A_tLmwrdUPWsTqzOF9-txnug4DFLpg/exec';
const params = new URLSearchParams({
    action: 'getMemoryReports',
    sessionToken: token,
    reportAccess: accessMode,
    sensitiveAccessToken: sensitiveAccessToken
});   
const response = await fetch(api, {

    method: 'POST',

    headers: {
        'Content-Type':
            'application/x-www-form-urlencoded'
    },

    body: params,

    cache: 'no-store'

});

if (!response.ok) {

    throw new Error('Unable to load Memories Reports.');

}const data = await response.json();

if (await window.handleExpiredSession(data, token)) {
    return;
}
if (
    sessionStorage.getItem('sessionToken') !== token ||
    !run.isConnected
) {
    return;
}

if (
    requiresSensitiveAccess &&
    data.code === 'SENSITIVE_REVERIFY_REQUIRED'
) {

    window.memoryReportVerifiedAccess = null;

    run.disabled = false;

    run.click();

    return;
}

if (data.status !== 'success') {
    throw new Error(
        data.message || 'Unable to load Memories.'
    );
}
if (
    !Array.isArray(data.myMemories) ||
    !Array.isArray(data.sharedMemories)
) {

    throw new Error('Invalid Memory Report response.');

}

const allRows = [
    ...data.myMemories.map(x => ({...x, _owned: true})),
    ...data.sharedMemories.map(x => ({...x, _owned: false}))
];        const esc=v=>String(v??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
        const dateOf=x=>{const v=String(x.memoryDate||'').slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(v)?v:'';};
        const countFiles=v=>String(v||'').split(/\n|,/).map(x=>x.trim()).filter(Boolean).length;
        const dateObj=v=>{const a=v.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]);};
        const weekStart=v=>{const d=dateObj(v);d.setDate(d.getDate()-((d.getDay()+6)%7));return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
        const periodKey=x=>{const d=dateOf(x);if(!d)return 'Undated';if(period.value === 'Between')return d;switch(period.value){case 'Date':case 'Today':return d;case 'Week':case 'This Week':case 'Weekly':return weekStart(d);case 'Month':case 'This Month':case 'Monthly':return d.slice(0,7);case 'Year':case 'This Year':case 'Yearly':return d.slice(0,4);case 'Daily':return d;default:return 'All';}};
        let rows=allRows.filter(x=>{
const d = dateOf(x);

if (period.value === 'Between') {
    if (filters.fromDate && (!d || d < filters.fromDate))
        return false;

    if (filters.toDate && (!d || d > filters.toDate))
        return false;
}
else if((period.value==='Date')&&d!==filters.periodDate)return false;
          else if(period.value==='Today'&&d!==todayISO)return false;
          else if((period.value==='Week')&&weekStart(d)!==weekStart(filters.periodWeek))return false;
          else if(period.value==='This Week'&&d&&weekStart(d)!==weekStart(todayISO))return false;
          else if((period.value==='Month')&&d.slice(0,7)!==filters.periodMonth)return false;
          else if(period.value==='This Month'&&d.slice(0,7)!==todayISO.slice(0,7))return false;
          else if((period.value==='Year')&&d.slice(0,4)!==String(filters.periodYear))return false;
          else if(period.value==='This Year'&&d.slice(0,4)!==todayISO.slice(0,4))return false;
          if(filters.title&&!String(x.title||'').toLowerCase().includes(filters.title.toLowerCase()))return false;
          if(filters.memoryType&&String(x.memoryType||'')!==filters.memoryType)return false;
          if(filters.category&&String(x.category||'')!==filters.category)return false;
          if(filters.place&&!String(x.memoryPlace||'').toLowerCase().includes(filters.place.toLowerCase()))return false;
          if(filters.priority&&String(x.priority||'Low')!==filters.priority)return false;
          if(filters.description&&!String(x.description||'').toLowerCase().includes(filters.description.toLowerCase()))return false;
          if(accessMode==='normal'&&String(x.isSensitive||'').toLowerCase()==='true')return false;
          if(accessMode==='sensitive'&&String(x.isSensitive||'').toLowerCase()!=='true')return false;
          const shareKind=String(x.shareType||'').toLowerCase();
          if(filters.visibleTo==='groups'&&shareKind!=='group')return false;
          if(filters.visibleTo==='favourites'&&shareKind!=='favourites')return false;
          const chosen=filters.mediaTypes||[];

if(!chosen.includes('All')){

    if(!chosen.length)return false;

    const has={
        Photos:countFiles(x.photos)>0,
        Videos:countFiles(x.videos)>0,
        'Voice Msg':countFiles(x.voiceMessages)>0,
       'Text Msg':
    String(x.description || '').trim().length > 0    };

    if(!chosen.some(k=>has[k]))return false;
}
          return true;
        });
        const fmtDate=v=>{if(!v||v==='All'||v==='Undated')return v||'';if(/^\d{4}-\d{2}-\d{2}$/.test(v)){const [y,m,d]=v.split('-');return `${d}-${m}-${y}`;}if(/^\d{4}-\d{2}$/.test(v)){const [y,m]=v.split('-');return new Date(+y,+m-1,1).toLocaleDateString('en-US',{month:'long',year:'numeric'});}return v;};
        const weekRangeLabel = v => {
    const start = dateObj(v);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    const endISO = `${end.getFullYear()}-${String(end.getMonth()+1).padStart(2,'0')}-${String(end.getDate()).padStart(2,'0')}`;

    return `Week - ${fmtDate(v)} to ${fmtDate(endISO)}`;
};
         const table=(heads,body)=>`<div class="memory-report-table-scroll" role="region" aria-label="Memories report table; scroll horizontally to view all columns" tabindex="0" style="width:calc(100% - 10px);margin:10px 5px;box-sizing:border-box;border:1px solid #c4d4ff;border-radius:8px;overflow-x:auto;"><table style="border-collapse:collapse;min-width:760px;width:100%;font-size:12px;background:#fff;">${heads}<tbody>${body}</tbody></table></div>`;  
       const th=(v,attrs='')=>`<th ${attrs} style="border:1px solid #b8cce0;padding:7px 5px;background:#e5f0fb;color:#234d70;text-align:center;white-space:nowrap;">${v}</th>`;
         const td=v=>`<td style="border:1px solid #d2deea;padding:6px 5px;vertical-align:top;">${v}</td>`;
        const mediaFiles=value=>String(value||'').split(/\n|,/).map(v=>v.trim()).filter(Boolean);
        const safeMediaUrl=value=>{try{const u=new URL(value);return u.protocol==='https:'?u.href:'';}catch(e){return '';}};
      const mediaCell = (value, kind, memoryId) => {

    const files = mediaFiles(value);

    if (!files.length) return '—';

    return `<div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${files.map((file, i) => {

            const url = safeMediaUrl(file);

            if (!url) return '';

            const match =
                url.match(/[?&]id=([A-Za-z0-9_-]+)/i) ||
                url.match(/\/d\/([A-Za-z0-9_-]+)/i);

            if (!match) return '';

            if (kind === 'video') {
                return 'Coming Soon';
            }

            const label = kind === 'photo'
                ? '📷 Photo '
                : '♫ Voice ';

            return `<button type="button"
                class="memory-secure-media-btn"
                data-memory-id="${esc(memoryId)}"
                data-file-id="${esc(match[1])}"
                data-media-kind="${esc(kind)}"
                style="padding:5px 7px;border:1px solid #9bb9d4;border-radius:6px;background:#fff;color:#245b91;cursor:pointer;">
                ${label}${i + 1}
            </button>`;

        }).join('')}
    </div>`;
};
        let output='';
        if(filters.reportType==='Abstract'){
          const groups={};rows.forEach(x=>{const k=periodKey(x);(groups[k] ||= []).push(x);});
          if(!rows.length)groups['No Records']=[];
          const keys=Object.keys(groups).sort((a,b)=>a==='No Records'?1:b==='No Records'?-1:a.localeCompare(b));
          let body='';keys.forEach((k,i)=>{const a=groups[k];let photos=0,videos=0,voices=0,texts=0,myGroups=0,favs=0,low=0,normal=0,high=0,total=a.length;a.forEach(x=>{photos+=countFiles(x.photos);videos+=countFiles(x.videos);voices+=countFiles(x.voiceMessages);if(!countFiles(x.photos)&&!countFiles(x.videos)&&!countFiles(x.voiceMessages))texts++;if(String(x.shareType||'').toLowerCase()==='group')myGroups++;if(String(x.shareType||'').toLowerCase()==='favourites')favs++;const pr=String(x.priority||'Low').toLowerCase();if(pr==='high')high++;else if(pr==='normal'||pr==='medium')normal++;else low++;});body+=`<tr>${td(i+1)}
${td(['Week','This Week','Weekly'].includes(period.value) && !filters.customSearch ? weekRangeLabel(k) : fmtDate(k))}
${td(total)}${td(photos)}${td(videos)}${td(voices)}${td(texts)}${td(myGroups)}${td(favs)}${td(low)}${td(normal)}${td(high)}</tr>`;});
      if (rows.length) {

    const totals = {
        memories: rows.length,
        photos: 0,
        videos: 0,
        voices: 0,
        texts: 0,
        groups: 0,
        favourites: 0,
        low: 0,
        normal: 0,
        high: 0
    };

    rows.forEach(x => {
        totals.photos += countFiles(x.photos);
        totals.videos += countFiles(x.videos);
        totals.voices += countFiles(x.voiceMessages);

        if (!countFiles(x.photos) && !countFiles(x.videos) && !countFiles(x.voiceMessages)) totals.texts++;

        if (String(x.shareType || '').toLowerCase() === 'group') totals.groups++;
        if (String(x.shareType || '').toLowerCase() === 'favourites') totals.favourites++;

        const p = String(x.priority || 'Low').toLowerCase();
        if (p === 'high') totals.high++;
        else if (p === 'normal' || p === 'medium') totals.normal++;
        else totals.low++;
    });

    body += `<tr style="font-weight:700;background:#e5f0fb;">
        ${td('')}
        ${td('TOTAL')}
        ${td(totals.memories)}
        ${td(totals.photos)}
        ${td(totals.videos)}
        ${td(totals.voices)}
        ${td(totals.texts)}
        ${td(totals.groups)}
        ${td(totals.favourites)}
        ${td(totals.low)}
        ${td(totals.normal)}
        ${td(totals.high)}
    </tr>`;

} else {
    body = `<tr>
        <td colspan="12"
            style="text-align:center;padding:15px;font-weight:600;color:#777;">
            ---- Nil ----
        </td>
    </tr>`;
}
           const h=`<thead><tr>${th('S.No','rowspan="2"')}${th('Date / Period','rowspan="2"')}${th('Total Memories','rowspan="2"')}${th('Total Documents','colspan="4"')}${th('Total In','colspan="2"')}${th('Priority','colspan="3"')}</tr><tr>${['Photos','Videos','Voice','Text Msgs','My Groups','My Favourites','Low','Normal','High'].map(v=>th(v)).join('')}</tr></thead>`;
        output=table(h,body);
        }else{
          const selectedMedia=filters.mediaTypes||[];
const showAllMedia=selectedMedia.includes('All');
           
const mediaColumns=[
{key:'Photos',head:'Photos',kind:'photo',field:'photos',width:165},
   {key:'Videos',head:'Videos',kind:'video',field:'videos'},
  {key:'Voice Msg',head:'Voice',kind:'voice',field:'voiceMessages'}
].filter(m=>showAllMedia||selectedMedia.includes(m.key));

const renderMemorySection = (rows, isOther) => {

const baseCols = ['S.No', 'Date'];

const showAllColumns = filters.columns === 'All';

const infoCols = isOther
    ? ['Created By']
    : showAllColumns
        ? [
            'Created By',
            'My Family Group',
            'Visible To',
            'Favourite Members'
          ]
        : ['Visible To'];
const detailCols=[
    'Title','Memory Type','Category','Place'
];

const showDescription =
    Boolean(filters.description) ||
    selectedMedia.includes('Text Msg') ||
    selectedMedia.includes('All');

const cols=[
    ...baseCols,
    ...infoCols,
    ...detailCols,
    ...mediaColumns.map(m=>m.head),
    ...(showDescription ? ['Description'] : []),
...(!isOther ? ['Priority'] : []),
...(!isOther && (accessMode === 'all' || showAllColumns) ? ['Sensitive'] : [])];
const h=`<thead><tr>${cols.map(v=>
    th(v, v==='Photos'?'width="165"':'')
).join('')}</tr></thead>`;
           const body=rows.map((x,i)=>{

    const shareKind=String(x.shareType||'').toLowerCase();

  let favouriteDetails = [];

try {
    favouriteDetails = Array.isArray(x.favouriteDetails)
        ? x.favouriteDetails
        : JSON.parse(x.favouriteDetails || '[]');
} catch (err) {
    favouriteDetails = [];
}

const favouriteListNames = favouriteDetails
    .map(item => String(item.listName || '').trim())
    .filter(Boolean)
    .join(', ');
const favouriteMemberNames = shareKind === 'group'
    ? String(x.familyGroupNames || '')
        .split(',')
        .map(name => name.trim())
        .filter(Boolean)
        .map(name => name + ' - All Members')
        .join(', ')
    : favouriteDetails
        .flatMap(item => {

            const members = Array.isArray(item.members)
                ? item.members
                : [];

            const isTrusted =
                String(item.listName || '')
                    .toLowerCase()
                    .includes('trusted members');

            if (isTrusted) {
                return members.map(member => {

    const groupName = String(
        member.familyName || ''
    )
        .replace(/\s*-\s*Trusted Members$/i, '')
        .trim();

    if (!groupName) {
        return 'Trusted Members';
    }

    return groupName + ' - Trusted Members';

});
            }

            return members.map(member =>
                String(
                    member.name || member.memberName || ''
                ).trim()
            );
        })
        .filter(Boolean)
        .filter((name, index, arr) =>
            arr.indexOf(name) === index
        )
        .join(', ');
              const visibleLabel =
    shareKind === 'group' ? 'My Groups' :
    shareKind === 'favourites' ? (favouriteListNames || 'My Favourites') :
    shareKind === 'custom' ? 'Custom' : 'Private';
const createdByText = isOther
    ? String(x.createdBy || '').trim()
    : String(x.createdByName || x.createdBy || '').trim();
const createdByCell = createdByText.toLowerCase() === 'my self'
    ? esc(createdByText)
    : `<span style="color:#7b2cbf;font-weight:600;">${esc(createdByText)}</span>`;
    const memoryDate = dateOf(x);
const dateLabel = fmtDate(memoryDate);
let periodText = '';

if (period.value === 'Between') {
    periodText = filters.fromDate && filters.toDate
        ? `Between - ${fmtDate(filters.fromDate)} to ${fmtDate(filters.toDate)}`
        : `Between - ${dateLabel}`;
} else {
    switch (period.value) {
        case 'Date':
        case 'Today':
        case 'Daily':
            periodText = `Date - ${dateLabel}`;
            break;

        case 'Week':
        case 'This Week':
        case 'Weekly': {
            const start = weekStart(memoryDate);
            const endDate = dateObj(start);
            endDate.setDate(endDate.getDate() + 6);
            const end = `${endDate.getFullYear()}-${String(endDate.getMonth()+1).padStart(2,'0')}-${String(endDate.getDate()).padStart(2,'0')}`;
            periodText = `Week - ${fmtDate(start)} to ${fmtDate(end)}`;
            break;
        }

        case 'Month':
        case 'This Month':
        case 'Monthly':
            periodText = `Month - ${fmtDate(memoryDate.slice(0,7))}`;
            break;

        case 'Year':
        case 'This Year':
        case 'Yearly':
            periodText = `Year - ${memoryDate.slice(0,4)}`;
            break;

        default:
            periodText = '';
    }
}

const vals = [
    i + 1,
    dateLabel
];

if (isOther) {

    vals.push(createdByCell);

} else {

    if (showAllColumns) {
        vals.push(
            createdByCell,
esc(
    [...new Set(
        String(x.familyGroupNames || '')
            .split(',')
            .map(name => name
                .replace(/\s*-\s*Trusted Members$/i, '')
                .trim())
            .filter(Boolean)
    )].join(', ')
)        );
    }

    vals.push(esc(visibleLabel));

    if (showAllColumns) {
        vals.push(esc(favouriteMemberNames));
    }

}

vals.push(
    esc(x.title || ''),
    esc(x.memoryType || ''),
    esc(x.category || ''),
    esc(x.memoryPlace || '')
);
  mediaColumns.forEach(m => {
vals.push(
    mediaCell(
        x[m.field],
        m.kind,
        x.memoryId
    )
);});

if (showDescription) {
    vals.push(esc(x.description || ''));
}

if (!isOther) {
    vals.push(esc(x.priority || 'Low'));
}
if (!isOther && (accessMode === 'all' || showAllColumns)) {   
   vals.push(
        String(x.isSensitive || '').toLowerCase() === 'true'
            ? 'Yes'
            : 'No'
    );
}     
const centerCols = ['S.No', 'Date', 'Sensitive'];
const autoWidthCols = [
    'S.No',
    'Date',
    'Created By',
    'My Family Group',
    'Visible To',
    'Memory Type',
    'Category',
    'Priority',
    'Sensitive'
];

return `<tr>${cols.map((colName, i) => {
    const v = vals[i];

    return `<td style="
    border:1px solid #d2deea;
    padding:6px 5px;
    vertical-align:top;
    ${centerCols.includes(colName) ? 'text-align:center;' : ''}
    ${autoWidthCols.includes(colName) ? 'white-space:nowrap;' : ''}
    ${colName === 'Favourite Members'
    ? 'width:110px;min-width:110px;max-width:110px;white-space:normal;overflow-wrap:anywhere;word-break:break-word;'
    : ''}
    ${colName==='Description'?'width:130px;min-width:130px;max-width:130px;white-space:normal;overflow-wrap:anywhere;word-break:break-word;':''}
    ${colName==='Photos'?'width:165px;min-width:165px;max-width:165px;':''}
">${v}</td>`;

    }).join('')}</tr>`;

}).join('');
           

let finalBody = '';

if (rows.length) {

    const totalPhotos = rows.reduce(
        (s, x) => s + countFiles(x.photos), 0
    );

    const totalVideos = rows.reduce(
        (s, x) => s + countFiles(x.videos), 0
    );

    const totalVoices = rows.reduce(
        (s, x) => s + countFiles(x.voiceMessages), 0
    );

    const totalVals = cols.map(col => {

        if (col === 'Date') return 'TOTAL';

        if (col === 'Title') return `${rows.length} Memories`;

        if (col === 'Photos') return totalPhotos;

        if (col === 'Videos') return totalVideos;

        if (col === 'Voice') return totalVoices;

        return '';
    });

    const totalRow = `<tr style="
        font-weight:700;
        background:#e5f0fb;
    ">
        ${totalVals.map(v => td(v)).join('')}
    </tr>`;

    finalBody = body + totalRow;

} else {

    finalBody = `
        <tr>
            <td colspan="${cols.length}"
                style="text-align:center;padding:15px;font-weight:600;color:#777;">
                ---- Nil ----
            </td>
        </tr>
    `;
}

return table(h, finalBody);
};

const myRows = rows.filter(x => x._owned);
const otherRows = rows.filter(x => !x._owned);

const sectionHeading = title => `
    <h3 style="
        color:#2d5274;
        text-align:center;
        margin:18px 0 8px;
        font-size:16px;
        font-weight:600;
    ">${title}</h3>
`;

output =
    sectionHeading('My Memories') +
    renderMemorySection(myRows, false);

if (otherRows.length) {
    output +=
        sectionHeading('Other Memories') +
        renderMemorySection(otherRows, true);
}        }
        window.memoryReportData={filters,rows};
let periodLabel = period.value;

if (period.value === 'Month') {
    periodLabel = fmtDate(filters.periodMonth);

} else if (period.value === 'Year') {
    periodLabel = `Year ${filters.periodYear}`;

} else if (period.value === 'Date') {
    periodLabel = `on ${fmtDate(filters.periodDate)}`;

} else if (period.value === 'Week') {
    periodLabel = weekRangeLabel(filters.periodWeek).replace('Week - ', '');
}
if (period.value === 'Between') {
   const from = filters.fromDate;
    const to = filters.toDate;

    if (from && to) {
        periodLabel = `${displayDate(from)} to ${displayDate(to)}`;
    } else if (from) {
        periodLabel = `From ${displayDate(from)}`;
    } else if (to) {
        periodLabel = `Upto ${displayDate(to)}`;
    } else {
        periodLabel = 'All';
    }
}

const reportHeading = `Memories ${filters.reportType} - ${periodLabel}`;
        const reportHtml=`<div class="activity-page activity-report-view memory-report-view">
          <h2 class="expense-title">${esc(reportHeading)}</h2>
          <div class="expense-panel">
            <div id="memoryReportOutput" class="expense-results">${output}</div>
            <div class="expense-report-actions">
              <div class="expense-download-wrap"
     style="position:relative;">

    <button type="button"
            id="memoryDownloadBtn"
            class="expense-secondary">
        Download ▾
    </button>

    <div id="memoryDownloadMenu"
         style="
    display:none;
    position:absolute!important;
    top:auto!important;
    bottom:calc(100% + 6px)!important;
    left:0!important;
    right:auto!important;
    width:100%!important;
    min-width:100px!important;
    flex-direction:column!important;
    background:#ffffff!important;
    border:1px solid #2477c8!important;
    border-radius:8px!important;
    padding:5px!important;
    box-sizing:border-box!important;
    box-shadow:0 3px 12px rgba(0,0,0,.15)!important;
    z-index:999999!important;
">

       <a href="#" data-export="pdf"
   style="display:block;padding:8px;text-align:center;color:#2d5274;text-decoration:none;font-size:14px;cursor:pointer;">
    PDF
</a>

<a href="#" data-export="word"
   style="display:block;padding:8px;text-align:center;color:#2d5274;text-decoration:none;font-size:14px;cursor:pointer;">
    Word
</a>

<a href="#" data-export="excel"
   style="display:block;padding:8px;text-align:center;color:#2d5274;text-decoration:none;font-size:14px;cursor:pointer;">
    Excel
</a>

    </div>

</div>

              <button type="button" id="memoryReportBack" class="expense-secondary">← Back</button>
              <button type="button" id="memoryReportHome" class="expense-secondary">⌂ Home</button>
            </div>
          </div>
        </div>`;
        showPage(reportHtml);
        const memoryPhotoOutput =
    document.getElementById('memoryReportOutput');
let mediaReverificationRunning = false;
let pendingMediaReverification = null;

let activeMediaRequest = null;
         memoryPhotoOutput
    .querySelectorAll('.memory-secure-media-btn')
    .forEach(btn => {

   btn.addEventListener('click', async () => {

    if (
    mediaReverificationRunning ||
    activeMediaRequest ||
    btn.disabled ||
    !btn.isConnected ||
    sessionStorage.getItem('sessionToken') !== token
) {
    return;
}

    const originalText = btn.textContent;

        btn.disabled = true;
        btn.textContent = 'Loading...';

let mediaUrl = '';

const mediaController =
    new AbortController();

activeMediaRequest = mediaController;

const mediaRequestMonitor = setInterval(() => {

    if (
        !btn.isConnected ||
        !memoryPhotoOutput.isConnected ||
        sessionStorage.getItem('sessionToken') !== token
    ) {

        mediaController.abort();

    }

}, 250);
        try {

           const blob = await loadSecureMemoryMedia(
    btn.dataset.memoryId,
    btn.dataset.fileId,
    sensitiveAccessToken,
        token,
    accessMode,
    mediaController.signal
);

if (
    mediaController.signal.aborted ||
    activeMediaRequest !== mediaController ||
    !btn.isConnected ||
    sessionStorage.getItem('sessionToken') !== token
) {
    return;
}

if (requiresSensitiveAccess) {

   const verified = verifiedAccess;

    if (
        !verified ||
        verified.sessionToken !== token ||
        verified.mode !== accessMode ||
        verified.token !== sensitiveAccessToken ||
        Number(verified.expiresAt || 0) <= Date.now()
    ) {

        const error = new Error(
            'Sensitive access expired.'
        );

        error.code =
            'SENSITIVE_REVERIFY_REQUIRED';

        throw error;

    }

}
            const kind = btn.dataset.mediaKind;

            if (
                (kind === 'photo' &&
                    !blob.type.startsWith('image/')) ||
                (kind === 'voice' &&
                    !blob.type.startsWith('audio/'))
            ) {
                throw new Error('Invalid media format.');
            }

document.querySelectorAll(
    '.memory-secure-media-modal'
).forEach(existingModal => {

    if (
        typeof existingModal.closeSecureMedia
            === 'function'
    ) {

        existingModal.closeSecureMedia();

    } else {

        existingModal.remove();

    }

});

mediaUrl = URL.createObjectURL(blob);
            const modal = document.createElement('div');
modal.className = 'memory-secure-media-modal';
            modal.style.cssText =
                'position:fixed;inset:0;z-index:1000000;' +
                'background:rgba(0,0,0,.82);display:flex;' +
                'align-items:center;justify-content:center;' +
                'padding:18px;box-sizing:border-box;';

            const closeBtn =
                document.createElement('button');

            closeBtn.type = 'button';
            closeBtn.textContent = '×';

            closeBtn.style.cssText =
                'position:absolute;top:12px;right:16px;' +
                'width:42px;height:42px;border:0;' +
                'border-radius:50%;background:#fff;' +
                'color:#222;font-size:30px;cursor:pointer;';

            const media = document.createElement(
                kind === 'photo' ? 'img' : 'audio'
            );

            media.src = mediaUrl;

            if (kind === 'photo') {

                media.style.cssText =
                    'max-width:100%;max-height:88vh;' +
                    'object-fit:contain;border-radius:6px;';

            } else {

                media.controls = true;

                media.style.cssText =
                    'width:100%;max-width:400px;';

            }
const mediaSessionMonitor = setInterval(() => {

    if (
        sessionStorage.getItem('sessionToken') !== token ||
!btn.isConnected ||
!modal.isConnected ||
(
    requiresSensitiveAccess &&
    (
        !verifiedAccess ||
verifiedAccess.sessionToken !== token ||
verifiedAccess.mode !== accessMode ||
verifiedAccess.token !== sensitiveAccessToken ||
Number(
    verifiedAccess.expiresAt || 0
) <= Date.now()
    )
)
    ) {
        close();
    }

}, 500);
           function close() {

    clearInterval(mediaSessionMonitor);

    if (kind === 'voice') {
        media.pause();
    }

    media.removeAttribute('src');

    if (kind === 'voice') {
        media.load();
    }

    if (mediaUrl) {

        URL.revokeObjectURL(mediaUrl);

        mediaUrl = '';

    }

                modal.remove();

                document.removeEventListener(
                    'keydown', onKeyDown
                );
            }

            function onKeyDown(event) {
                if (event.key === 'Escape') close();
            }

modal.closeSecureMedia = close;

closeBtn.onclick = close;
            modal.onclick = event => {
                if (event.target === modal) close();
            };

            document.addEventListener(
                'keydown', onKeyDown
            );

            modal.append(closeBtn, media);

            document.body.appendChild(modal);

        } catch (error) {

            if (mediaUrl) {
                URL.revokeObjectURL(mediaUrl);
            }

           if (
    mediaController.signal.aborted ||
    activeMediaRequest !== mediaController ||
    !btn.isConnected ||
    sessionStorage.getItem('sessionToken') !== token
) {
    return;
}

if (
    requiresSensitiveAccess &&
    error.code === 'SENSITIVE_REVERIFY_REQUIRED'
) {

    sensitiveAccessToken = '';
pendingMediaReverification = {
    memoryId: btn.dataset.memoryId,
    fileId: btn.dataset.fileId,
    mediaKind: btn.dataset.mediaKind,
    sessionToken: token,
    accessMode: accessMode
};
    mediaReverificationRunning = true;

const requestedMedia =
    pendingMediaReverification;

let verificationInput = null;

function restoreMediaReport(
    newAccessToken = '',
    reopenMedia = false
) {

   if (
    sessionStorage.getItem('sessionToken') !== token ||
    !mediaReverificationRunning ||
    pendingMediaReverification !== requestedMedia ||
    !verificationInput ||
    !verificationInput.isConnected ||
    document.getElementById('reportPassCode')
        !== verificationInput
) {
    return;
}

pendingMediaReverification = null;

mediaReverificationRunning = false;

    window.memoryReportVerifiedAccess =
        newAccessToken
            ? {
                mode: accessMode,
                token: newAccessToken,
                sessionToken: token,
                expiresAt: Date.now() + 290000
            }
            : null;

    memoryReportsFilterPageNew(
        backFunction,
        customSearch,
        accessMode,
        reopenMedia ? requestedMedia : null
    );

    const restoredType =
        document.getElementById('memRptType');

    if (restoredType && savedMediaReportFields.memRptType) {

        restoredType.value =
            savedMediaReportFields.memRptType;

        restoredType.dispatchEvent(
            new Event('change')
        );
    }

    Object.entries(savedMediaReportFields)
        .forEach(([id, value]) => {

            const el = document.getElementById(id);

            if (!el) return;

            if (el.type === 'checkbox') {
                el.checked = value;
            } else {
                el.value = value;
            }

        });

    document.getElementById('memRptVisibleTo')
        ?.dispatchEvent(new Event('change'));

    document.getElementById('memRptPeriod')
        ?.dispatchEvent(new Event('change'));

    if (reopenMedia) {

        const generateBtn =
            document.getElementById('memRptGenerate');

        setTimeout(() => {

            if (
                generateBtn?.isConnected &&
                sessionStorage.getItem('sessionToken') === token
            ) {
                generateBtn.click();
            }

        }, 0);
    }
}

openSensitive(
    'Memory',
    accessMode === 'sensitive'
        ? 'Sensitive Reports'
        : 'All Reports',

    () => restoreMediaReport(),

    (newAccessToken) => {

        if (!newAccessToken) return;

        restoreMediaReport(newAccessToken, true);
    }
);

verificationInput =
    document.getElementById('reportPassCode');
return;
}

showMemoryMessage(
    'Media Access',
    error.message || 'Unable to open media.'
);

       } finally {

    clearInterval(mediaRequestMonitor);

    if (activeMediaRequest === mediaController) {

        activeMediaRequest = null;

    }

    btn.disabled = false;
    btn.textContent = originalText;

        }

    });

});
         if (mediaToReopen) {

    const requestedMedia = mediaToReopen;

    mediaToReopen = null;

    if (
        requestedMedia.sessionToken === token &&
        requestedMedia.accessMode === accessMode &&
        sessionStorage.getItem('sessionToken') === token
    ) {

        const targetMediaBtn = Array.from(
            memoryPhotoOutput.querySelectorAll(
                '.memory-secure-media-btn'
            )
        ).find(button =>

            button.dataset.memoryId ===
                requestedMedia.memoryId &&

            button.dataset.fileId ===
                requestedMedia.fileId &&

            button.dataset.mediaKind ===
                requestedMedia.mediaKind
        );

        if (targetMediaBtn) {

            setTimeout(() => {

                if (
                    targetMediaBtn.isConnected &&
memoryPhotoOutput.isConnected &&
requestedMedia.sessionToken === token &&
requestedMedia.accessMode === accessMode &&
sessionStorage.getItem('sessionToken') === token
                ) {
                    targetMediaBtn.click();
                }

            }, 0);

        } else {

            showMemoryMessage(
                'Media Access',
                'Selected media is no longer available.'
            );
        }
    }
}
        const downloadBtn=document.getElementById('memoryDownloadBtn');
        const downloadMenu=document.getElementById('memoryDownloadMenu');
         const reportOutput=document.getElementById('memoryReportOutput');
         function isDownloadSensitiveAccessExpired() {

    return requiresSensitiveAccess && (

        !verifiedAccess ||

        verifiedAccess.sessionToken !== token ||

        verifiedAccess.mode !== accessMode ||

        !sensitiveAccessToken ||

        verifiedAccess.token !== sensitiveAccessToken ||

        !(Number(verifiedAccess.expiresAt) > Date.now())

    );
}


function reopenSensitiveReportForDownload() {

    if (
        !requiresSensitiveAccess ||
        !reportOutput?.isConnected ||
        sessionStorage.getItem('sessionToken') !== token
    ) return;

    closeReportMedia();

    window.memoryReportVerifiedAccess = null;

    sensitiveAccessToken = '';

    memoryReportsFilterPageNew(
        backFunction,
        customSearch,
        accessMode
    );

    const restoredType =
        document.getElementById('memRptType');

    if (
        restoredType &&
        savedMediaReportFields.memRptType
    ) {

        restoredType.value =
            savedMediaReportFields.memRptType;

        restoredType.dispatchEvent(
            new Event('change')
        );

    }

    Object.entries(savedMediaReportFields)
        .forEach(([id, value]) => {

            const el = document.getElementById(id);

            if (!el) return;

            if (el.type === 'checkbox') {
                el.checked = value;
            } else {
                el.value = value;
            }

        });

    document.getElementById('memRptVisibleTo')
        ?.dispatchEvent(new Event('change'));

    document.getElementById('memRptPeriod')
        ?.dispatchEvent(new Event('change'));

    const generateBtn =
        document.getElementById('memRptGenerate');

    if (
        generateBtn?.isConnected &&
        sessionStorage.getItem('sessionToken') === token
    ) {

        generateBtn.click();

    }

}
         function assertExportSession() {

    if (
        !reportOutput ||
        !reportOutput.isConnected ||
        sessionStorage.getItem('sessionToken') !== token
    ) {

        throw new Error(
            'Report session expired. Please open the report again.'
        );

    }

    if (requiresSensitiveAccess) {

       const verified = verifiedAccess;

        if (
            !verified ||
            verified.sessionToken !== token ||
            verified.mode !== accessMode ||
            verified.token !== sensitiveAccessToken ||
            Number(verified.expiresAt || 0) <= Date.now()
        ) {

            throw new Error(
                'Sensitive access expired. Please verify again.'
            );

        }

    }

}

async function verifyCurrentExportAccess() {

    assertExportSession();

    const response = await fetch(api, {

        method: 'POST',

        headers: {
            'Content-Type':
                'application/x-www-form-urlencoded'
        },

        body: new URLSearchParams({
            action: 'getMemoryReports',
            sessionToken: token,
            reportAccess: accessMode,
            sensitiveAccessToken: sensitiveAccessToken
        }),

        cache: 'no-store'

    });

    if (!response.ok) {

        throw new Error(
            'Unable to verify current report access.'
        );

    }

    const result = await response.json();

    assertExportSession();

    if (await window.handleExpiredSession(result, token)) {

        throw new Error('Login session expired.');

    }

    assertExportSession();
if (
    requiresSensitiveAccess &&
    result.code === 'SENSITIVE_REVERIFY_REQUIRED'
) {

    const error = new Error(
        'Sensitive access expired.'
    );

    error.code = 'SENSITIVE_REVERIFY_REQUIRED';

    throw error;
}
    if (
        result.status !== 'success' ||
        !Array.isArray(result.myMemories) ||
        !Array.isArray(result.sharedMemories)
    ) {

        throw new Error(
            result.message ||
            'Report access verification failed.'
        );

    }

    const currentRows = [
        ...result.myMemories.map(
            item => ({...item, _owned: true})
        ),
        ...result.sharedMemories.map(
            item => ({...item, _owned: false})
        )
    ];

    const currentSnapshot = new Set(
        currentRows.map(item => JSON.stringify(item))
    );

    const originalRows = allRows;

    if (
        originalRows.some(item =>
            !currentSnapshot.has(JSON.stringify(item))
        )
    ) {

        throw new Error(
            'Memory access or report data has changed. Please generate the report again.'
        );

    }

    assertExportSession();

}
let memoryExportRunning = false;

const exportMemoryReport = async format => {

    if (memoryExportRunning) return;

    memoryExportRunning = true;

    try {

        const heading = document.querySelector(
            '.memory-report-view .expense-title'
        )?.textContent || 'oneFaMiLe Memories Report';

      if (
    !reportOutput ||
    !reportOutput.isConnected ||
    sessionStorage.getItem('sessionToken') !== token
) {

    throw new Error(
        'Report session expired. Please open the report again.'
    );

}

if (requiresSensitiveAccess) {

    const verified = verifiedAccess;

    if (
        !verified ||
        verified.sessionToken !== token ||
        verified.mode !== accessMode ||
        verified.token !== sensitiveAccessToken ||
        Number(verified.expiresAt || 0) <= Date.now()
    ) {

        throw new Error(
            'Sensitive access expired. Please verify again.'
        );

    }

}

assertExportSession();

const exportContent = reportOutput.cloneNode(true);
       exportContent.querySelectorAll(
    '.memory-report-table-scroll'
).forEach(wrapper => {

    wrapper.replaceWith(
        ...Array.from(wrapper.childNodes)
    );

});

exportContent.querySelectorAll('table')
    .forEach(table => {

        table.style.minWidth = '0';
        table.style.width = '100%';
        table.style.maxWidth = '100%';

    });

        exportContent.querySelectorAll('button')
    .forEach(btn => {

        btn.replaceWith(
            document.createTextNode(
                btn.textContent || ''
            )
        );

    });

exportContent.querySelectorAll('a')
    .forEach(link => {

        link.replaceWith(
            document.createTextNode(
                link.textContent || ''
            )
        );

    });

exportContent.querySelectorAll(
    'img, audio, video, iframe, source, object, embed'
).forEach(media => {

    media.remove();

});

exportContent.querySelectorAll('*')
    .forEach(element => {

        Array.from(element.attributes)
            .forEach(attribute => {

                const name =
                    attribute.name.toLowerCase();

                if (
                    name.startsWith('data-') ||
                    name.startsWith('on') ||
                    ['href', 'src', 'srcset', 'poster']
                        .includes(name)
                ) {

                    element.removeAttribute(
                        attribute.name
                    );

                }

            });

    });

        const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${esc(heading)}</title>

            <style>
                @page {
                    size: A4 landscape;
                    margin: 8mm;
                }

                body {
                    font-family: Arial, sans-serif;
                    font-size: 11px;
                    color: #222;
                }

                h2, h3 {
                    text-align: center;
                    color: #2d5274;
                }

                table {
                    border-collapse: collapse;
                    width: 100%;
                    table-layout: auto;
                }

                th, td {
                    border: 1px solid #888;
                    padding: 5px;
                    white-space: normal !important;
                    overflow-wrap: anywhere;
                }

                th {
                    background: #e5f0fb;
                }

                thead {
                    display: table-header-group;
                }

                tr {
                    break-inside: avoid;
                }
                @media print {

    @page {
        size: A4 landscape;
        margin: 8mm;
    }

    html, body {
        width: auto !important;
        margin: 0 !important;
        padding: 0 !important;
    }

    .memory-report-table-scroll {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        overflow: visible !important;
        border: none !important;
    }

    table {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        table-layout: fixed !important;
        font-size: 9px !important;
    }

    th, td {
        width: auto !important;
        min-width: 0 !important;
        max-width: none !important;
        padding: 3px !important;
        white-space: normal !important;
        overflow-wrap: anywhere !important;
        word-break: break-word !important;
    }

    h2, h3 {
        text-align: center !important;
    }

}
            </style>
        </head>

        <body>
            <h2>${esc(heading)}</h2>
            ${exportContent.innerHTML}
        </body>
        </html>`;

 if (format === 'pdf') {

    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Downloading...';

    try {

        const loadPdfScript = src =>
            new Promise((resolve, reject) => {

                const script = document.createElement('script');

                script.src = src;
                script.onload = resolve;

                script.onerror = () => {
                    script.remove();
                    reject(new Error('PDF library loading failed.'));
                };

                document.head.appendChild(script);

            });

        if (!window.jspdf?.jsPDF) {

            await loadPdfScript(
                'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js'
            );

        }

        const { jsPDF } = window.jspdf;

        if (typeof jsPDF.API.autoTable !== 'function') {

            await loadPdfScript(
                'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js'
            );

        }

        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4'
        });

        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        const margin = 8;
        const tableWidth = pageWidth - (margin * 2);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(15);
        doc.setTextColor(45, 82, 116);

        doc.text(
            heading,
            pageWidth / 2,
            13,
            { align: 'center' }
        );

        let currentY = 21;

        const tables = Array.from(
            exportContent.querySelectorAll('table')
        );

        if (!tables.length) {
            throw new Error('No report tables found.');
        }

        tables.forEach(table => {

            let previous = table.previousElementSibling;

            let sectionTitle = '';

            if (previous && previous.tagName === 'H3') {
                sectionTitle = previous.textContent.trim();
            }

            if (currentY > pageHeight - 35) {
                doc.addPage();
                currentY = 12;
            }

            if (sectionTitle) {

                doc.setFont('helvetica', 'bold');
                doc.setFontSize(11);
                doc.setTextColor(45, 82, 116);

                doc.text(
                    sectionTitle,
                    pageWidth / 2,
                    currentY,
                    { align: 'center' }
                );

                currentY += 5;

            }

            doc.autoTable({

                html: table,

                startY: currentY,

                theme: 'grid',

                tableWidth: tableWidth,

                margin: {
                    top: 10,
                    bottom: 10,
                    left: margin,
                    right: margin
                },

                useCss: false,

                showHead: 'everyPage',

                rowPageBreak: 'avoid',

                styles: {
                    font: 'helvetica',
                    fontSize: 7,
                    cellPadding: 1.5,
                    overflow: 'linebreak',
                    cellWidth: 'auto',
                    valign: 'middle',
                    textColor: [30, 30, 30],
                    lineColor: [150, 150, 150],
                    lineWidth: 0.15
                },

                headStyles: {
                    fillColor: [229, 240, 251],
                    textColor: [30, 30, 30],
                    fontStyle: 'bold',
                    halign: 'center'
                },

                footStyles: {
                    fillColor: [229, 240, 251],
                    textColor: [30, 30, 30],
                    fontStyle: 'bold'
                },

                showFoot: 'lastPage',

                didParseCell: function(data) {

                    const raw = data.cell.raw;

                    if (raw && raw.querySelector) {

                        const link = raw.querySelector('a[href]');

                        if (link) {
                            data.cell.styles.textColor =
                                [0, 80, 180];
                        }

                    }

                },

                didDrawCell: function(data) {

                    const raw = data.cell.raw;

                    if (raw && raw.querySelector) {

                        const link = raw.querySelector('a[href]');

                        if (link && /^https?:\/\//i.test(link.href)) {

                            doc.link(
                                data.cell.x,
                                data.cell.y,
                                data.cell.width,
                                data.cell.height,
                                { url: link.href }
                            );

                        }

                    }

                }

            });

            currentY = doc.lastAutoTable.finalY + 10;

        });

        const totalPages = doc.getNumberOfPages();

        for (let page = 1; page <= totalPages; page++) {

            doc.setPage(page);
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.setTextColor(100);

            doc.text(
                page + ' / ' + totalPages,
                pageWidth / 2,
                pageHeight - 4,
                { align: 'center' }
            );

        }

await verifyCurrentExportAccess();

doc.save('oneFaMiLe_Memories_Report.pdf');
    } finally {

        downloadBtn.disabled = false;
        downloadBtn.textContent = 'Download ▾';

    }

    return;

}

        const isWord = format === 'word';

        const extension = isWord ? 'doc' : 'xls';

        const mimeType = isWord
            ? 'application/msword'
            : 'application/vnd.ms-excel';
await verifyCurrentExportAccess();

        const blob = new Blob(
            ['\uFEFF', html],
            { type: mimeType + ';charset=utf-8' }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');

        link.href = url;

        link.download =
            'oneFaMiLe_Memories_Report.' + extension;

        document.body.appendChild(link);

        link.click();

        setTimeout(() => {

            link.remove();
            URL.revokeObjectURL(url);

        }, 10000);

    } catch (error) {

    console.error('Memory Report Download:', error);

    if (
        reportOutput.isConnected &&
        sessionStorage.getItem('sessionToken') === token
    ) {

if (
    requiresSensitiveAccess &&
    (
        isDownloadSensitiveAccessExpired() ||
        error.code === 'SENSITIVE_REVERIFY_REQUIRED'
    )
) {

    reopenSensitiveReportForDownload();

} else {

    memoryStyleOnce();

    showMemoryMessage(
        'Download',
        esc(error.message || 'Download failed.')
    );

}
    }

} finally {

    memoryExportRunning = false;

}

};

if (downloadBtn && downloadMenu) {

    downloadBtn.onclick = event => {

    event.stopPropagation();

    if (isDownloadSensitiveAccessExpired()) {

        downloadMenu.style.display = 'none';

        reopenSensitiveReportForDownload();

        return;
    }

    downloadMenu.style.display =
        downloadMenu.style.display === 'none'
            ? 'flex'
            : 'none';

};

    downloadMenu.querySelectorAll('[data-export]')
        .forEach(btn => {

            btn.onclick = event => {
event.preventDefault();
                event.stopPropagation();

                downloadMenu.style.display = 'none';

                exportMemoryReport(btn.dataset.export);

            };

        });

    document.addEventListener('click', event => {

        if (!event.target.closest(
            '.memory-report-view .expense-download-wrap'
        )) {

            downloadMenu.style.display = 'none';

        }

    });

}
        
        function closeReportMedia() {

    document.querySelectorAll(
        '.memory-secure-media-modal'
    ).forEach(modal => {

        if (
            typeof modal.closeSecureMedia
                === 'function'
        ) {

            modal.closeSecureMedia();

        } else {

            modal.remove();

        }

    });

pendingMediaReverification = null;

mediaReverificationRunning = false;
if (activeMediaRequest) {

    activeMediaRequest.abort();

    activeMediaRequest = null;

}
}

const reportBack =
    document.getElementById('memoryReportBack');

if (reportBack) {

    reportBack.onclick = () => {

        closeReportMedia();

        memoryReportsFilterPageNew(
            backFunction,
            customSearch,
            accessMode
        );

    };

}

const reportHome =
    document.getElementById('memoryReportHome');

if (reportHome) {

    reportHome.onclick = () => {

        closeReportMedia();

        if (typeof window.showHome === 'function') {

            window.showHome();

        } else if (typeof showHome === 'function') {

            showHome();

        }

    };
}
      }catch(error){status.textContent=error.message||'Unable to load Memories.';}finally{run.disabled=false;}
    };
}
