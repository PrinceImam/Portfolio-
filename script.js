document.addEventListener('DOMContentLoaded', () => {
    const navAnchors = document.querySelectorAll('.nav-anchor');
    const layoutPanels = document.querySelectorAll('.magazine-panel');

    // Central Modular SPA Router Function
    function executePanelSwitch(requestedPanelId) {
        // Step 1: Handle active highlight attributes on navigation nodes
        navAnchors.forEach(anchor => {
            if (anchor.getAttribute('data-portal') === requestedPanelId) {
                anchor.classList.add('active');
            } else {
                anchor.classList.remove('active');
            }
        });

        // Step 2: Swap absolute visibility parameters on layout panels
        layoutPanels.forEach(panel => {
            if (panel.id === requestedPanelId) {
                panel.classList.add('active-panel');
                // Auto scroll smoothly to apex boundary height
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                panel.classList.remove('active-panel');
            }
        });
    }

    // Attach native event loops directly to nodes
    navAnchors.forEach(trigger => {
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            const panelKey = trigger.getAttribute('data-portal');
            executePanelSwitch(panelKey);
        });
    });

    // Explicitly mount function to global scope context for secondary button bindings
    window.executePanelSwitch = executePanelSwitch;
});
