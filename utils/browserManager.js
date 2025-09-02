class BrowserManager {
    static async maximizeWindow(page) {
        try {
            console.log('🖥️ Maximizing browser window quickly...');
            
            // Set to maximum viewport size
            await page.setViewportSize({ width: 1920, height: 1080 });
            
            // Quick maximization for visual testing
            await page.evaluate(() => {
                window.moveTo(0, 0);
                window.resizeTo(screen.availWidth, screen.availHeight);
            });
            
            await page.waitForTimeout(200); // Reduced delay
            const viewportSize = await page.viewportSize();
            console.log(`✅ Window maximized to: ${viewportSize.width}x${viewportSize.height}`);
            
            return viewportSize;
            
        } catch (error) {
            console.warn('⚠️ Quick window maximization:', error.message);
            // Quick fallback
            await page.setViewportSize({ width: 1366, height: 768 });
            return await page.viewportSize();
        }
    }

    static async verifyWindowMaximized(page) {
        const viewportSize = await page.viewportSize();
        const isMaximized = viewportSize.width >= 1366 && viewportSize.height >= 768;
        
        console.log(`📏 Current viewport: ${viewportSize.width}x${viewportSize.height}`);
        return isMaximized;
    }
}

module.exports = BrowserManager;