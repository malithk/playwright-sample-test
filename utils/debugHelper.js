class DebugHelper {
    static async logAllElements(page) {
        console.log('=== DEBUG: ALL FORM ELEMENTS ===');
        
        // Log all input fields
        const inputs = await page.$$eval('input', elements => 
            elements.map((el, index) => ({
                index,
                type: el.type,
                placeholder: el.placeholder,
                name: el.name,
                id: el.id,
                className: el.className
            }))
        );
        console.log('Input fields:', inputs);

        // Log all select fields
        const selects = await page.$$eval('select', elements => 
            elements.map((el, index) => ({
                index,
                innerHTML: el.innerHTML,
                name: el.name,
                id: el.id,
                className: el.className
            }))
        );
        console.log('Select fields:', selects);

        // Log all buttons
        const buttons = await page.$$eval('button', elements => 
            elements.map((el, index) => ({
                index,
                text: el.textContent.trim(),
                type: el.type,
                className: el.className
            }))
        );
        console.log('Buttons:', buttons);

        // Take screenshot
        await page.screenshot({ path: 'debug-all-elements.png', fullPage: true });
    }
}

module.exports = DebugHelper;