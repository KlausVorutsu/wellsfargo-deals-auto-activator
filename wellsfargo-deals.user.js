// ==UserScript==
// @name         Wells Fargo Auto-Activate Deals
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Automatically add all Wells Fargo deals to card.
// @author       KlausVorutsu
// @match        https://web.secure.wellsfargo.com/auth/deals-portal*
// @icon         https://web.secure.wellsfargo.com/favicon.ico
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    async function activateAllDeals() {
        console.log("Starting Wells Fargo auto-activation...");
        let dealsActivated = 0;

        // Use a while loop to keep finding the NEXT available button,
        // avoiding stale DOM elements when the page re-renders.
        while (true) {
            // 1. Find all elements that have the text "Activate" (and ensure it's not "Activated")
            let offerStatusElements = Array.from(document.getElementsByClassName("AvailableDealTile2__activation-status___jsguf"))
                .filter(el => el.textContent.trim() === "Activate");

            // If none are left, break out of the loop
            if (offerStatusElements.length === 0) {
                break;
            }

            console.log(`Found ${offerStatusElements.length} deal(s) left. Clicking the next one...`);
            // Target the actual outer tile button if possible, otherwise click the text
            let tileToClick = offerStatusElements[0].closest('[role="button"]') || offerStatusElements[0];
            tileToClick.click();
            // 2. Wait for the dialog to open and look for the close button
            let xButtons = [];
            let tries = 0;
            do {
                await new Promise(r => setTimeout(r, 2000)); // Be nice to WF servers
                xButtons = document.querySelectorAll('button[class*="Header__close"]');
                tries++;
            } while (xButtons.length === 0 && tries < 5);
            // 3. Close the dialog
            if (xButtons.length > 0) {
                xButtons[0].click();
            } else {
                console.log("Could not find the close button (X), trying Escape key fallback.");
                document.dispatchEvent(new KeyboardEvent('keydown', { 'key': 'Escape' }));
            }

            dealsActivated++;

            // Wait 1 second before moving to the next deal to let the page redraw
            await new Promise(r => setTimeout(r, 1000));
        }
        if (dealsActivated > 0) {
            console.log(`Finished! Successfully activated ${dealsActivated} deals.`);
            alert(`All done! Successfully activated ${dealsActivated} deals.`);
        } else {
            alert("No unactivated deals found. Make sure the deals page is loaded.");
        }
    }

    function createTriggerButton() {
        if (document.getElementById('wf-auto-activate-btn')) return;

        const btn = document.createElement('button');
        btn.id = 'wf-auto-activate-btn';
        btn.textContent = 'Auto-Activate Deals';
        btn.style.position = 'fixed';
        btn.style.bottom = '20px';
        btn.style.right = '20px';
        btn.style.zIndex = '999999';
        btn.style.padding = '12px 20px';
        btn.style.backgroundColor = '#d71e28'; // Wells Fargo Red
        btn.style.color = 'white';
        btn.style.border = 'none';
        btn.style.borderRadius = '5px';
        btn.style.cursor = 'pointer';
        btn.style.fontWeight = 'bold';
        btn.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
        btn.addEventListener('click', () => {
            btn.textContent = 'Activating... (Do not click)';
            btn.style.backgroundColor = '#555';
            btn.disabled = true;
            activateAllDeals().then(() => {
                btn.textContent = 'Auto-Activate Deals';
                btn.style.backgroundColor = '#d71e28';
                btn.disabled = false;
            });
        });
        document.body.appendChild(btn);
    }

    setTimeout(createTriggerButton, 3000);

})();