import { test, expect } from '@playwright/test';

test.describe('Theme and Responsiveness Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the app
    await page.goto('http://localhost:5173/');
    // Wait for the app to load
    await page.waitForSelector('h1', { timeout: 10000 });
  });

  test.describe('Dark only theme', () => {
    test('should always render dark, with no theme toggle', async ({ page }) => {
      await expect(page.locator('html')).toHaveClass(/dark/);
      await expect(page.locator('[data-testid="button-theme-toggle"]')).toHaveCount(0);
      await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(10, 10, 10)');
    });

    test('should ignore a light preference saved by an earlier version', async ({ page }) => {
      await page.evaluate(() => localStorage.setItem('toolmaster-ui-theme', 'light'));
      await page.reload();
      await expect(page.locator('html')).toHaveClass(/dark/);
      await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(10, 10, 10)');
    });
  });

  test.describe('Responsiveness Tests', () => {
    test('should display mobile menu button on small screens', async ({ page }) => {
      // Set viewport to mobile size
      await page.setViewportSize({ width: 375, height: 667 });
      
      // Wait for responsive layout to adjust
      await page.waitForTimeout(500);
      
      // Check if mobile menu button is visible
      const mobileMenuButton = await page.locator('[data-testid="button-mobile-menu"]');
      await expect(mobileMenuButton).toBeVisible();
      
      // Check if sidebar is hidden by default
      const sidebar = await page.locator('aside').first();
      await expect(sidebar).toHaveClass(/-translate-x-full/);
      
      // Open sidebar
      await mobileMenuButton.click();
      await expect(sidebar).not.toHaveClass(/-translate-x-full/);
    });

    test('should hide mobile menu button on desktop screens', async ({ page }) => {
      // Set viewport to desktop size
      await page.setViewportSize({ width: 1920, height: 1080 });
      
      // Wait for responsive layout to adjust
      await page.waitForTimeout(500);
      
      // Check if mobile menu button is hidden
      const mobileMenuButton = await page.locator('[data-testid="button-mobile-menu"]');
      await expect(mobileMenuButton).toBeHidden();
      
      // Check if desktop navigation in header is visible
      const desktopNav = await page.locator('header nav'); // Get the header nav
      await expect(desktopNav).toBeVisible();
      
      // Check if sidebar is hidden on desktop (sidebar only for mobile/tablet now)
      const sidebar = await page.locator('aside').first();
      await expect(sidebar).toBeHidden(); // Should be hidden on desktop
    });

    test('should adjust sidebar width on different screen sizes', async ({ page }) => {
      // Test tablet size
      await page.setViewportSize({ width: 768, height: 1024 });
      
      // Open sidebar if needed
      const mobileMenuButton = await page.locator('[data-testid="button-mobile-menu"]');
      const isMobileMenuVisible = await mobileMenuButton.isVisible();
      
      if (isMobileMenuVisible) {
        await mobileMenuButton.click();
      }
      
      // Wait for sidebar to be visible
      await page.waitForTimeout(500);
      
      const sidebarTablet = await page.locator('aside').first();
      const tabletWidth = await sidebarTablet.evaluate((el) => {
        return window.getComputedStyle(el).width;
      });
      expect(parseInt(tabletWidth)).toBeLessThanOrEqual(288); // 18rem = 288px
      
      // Test desktop size
      await page.setViewportSize({ width: 1920, height: 1080 });
      const sidebarDesktop = await page.locator('aside').first();
      await expect(sidebarDesktop).toBeHidden(); // Should be hidden on desktop
    });

    test('should adjust header text size on different screens', async ({ page }) => {
      // Test mobile
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(500);
      
      const brandMobile = await page.locator('header span:has-text("ToolMaster")').first();
      const mobileFontSize = await brandMobile.evaluate((el) => {
        return window.getComputedStyle(el).fontSize;
      });
      expect(parseInt(mobileFontSize)).toBeGreaterThan(10); // Should have readable size
      
      // Test desktop
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(500);
      
      const brandDesktop = await page.locator('header span:has-text("ToolMaster")').first();
      const desktopFontSize = await brandDesktop.evaluate((el) => {
        return window.getComputedStyle(el).fontSize;
      });
      expect(parseInt(desktopFontSize)).toBeGreaterThan(10); // Should have readable size
    });

    test('should adjust main content padding on different screens', async ({ page }) => {
      // Test mobile
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(500);
      
      const mainMobile = await page.locator('main').first();
      const mobilePadding = await mainMobile.evaluate((el) => {
        return window.getComputedStyle(el).padding;
      });
      expect(mobilePadding).toBe('12px'); // p-3
      
      // Test desktop
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(500);
      
      const mainDesktop = await page.locator('main').first();
      const desktopPadding = await mainDesktop.evaluate((el) => {
        return window.getComputedStyle(el).padding;
      });
      expect(desktopPadding).toBe('24px'); // p-6
    });
  });

  test.describe('Navigation Tests', () => {
    test('should navigate between pages correctly on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(500);
      
      // Open sidebar
      await page.click('[data-testid="button-mobile-menu"]');
      await page.waitForSelector('[data-testid="nav-text-converter"]', { timeout: 5000 });
      
      // Navigate to text converter
      await page.click('[data-testid="nav-text-converter"]');
      await page.waitForURL('**/text-converter', { timeout: 5000 });
      
      // Check if URL changed
      expect(page.url()).toContain('/text-converter');
      
      // Check if we're on the text converter page by looking for page-specific content
      const pageContent = await page.locator('main');
      await expect(pageContent).toBeVisible();
    });

    test('should navigate between pages correctly on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(500);
      
      // Find visible navigation button in header
      const navButtons = await page.locator('header nav button[data-testid^="nav-"]').all();
      let visibleNavButton = null;
      let targetRoute = null;
      
      for (const button of navButtons) {
        const isVisible = await button.isVisible();
        if (isVisible) {
          visibleNavButton = button;
          const testId = await button.getAttribute('data-testid');
          if (testId === 'nav-password-generator') {
            targetRoute = '/password';
          } else if (testId === 'nav-text-converter') {
            targetRoute = '/text-converter';
          } else if (testId === 'nav-base64-encoder') {
            targetRoute = '/base64';
          } else if (testId === 'nav-text-counter') {
            targetRoute = '/';
          } else if (testId === 'nav-qr-code-generator') {
            targetRoute = '/qr-code';
          } else if (testId === 'nav-color-picker') {
            targetRoute = '/color-picker';
          }
          break;
        }
      }
      
      expect(visibleNavButton).not.toBeNull();
      expect(targetRoute).not.toBeNull();
      
      // Navigate using the found button
      await visibleNavButton.click();
      await page.waitForURL(`**${targetRoute}`, { timeout: 5000 });
      
      // Check if URL changed
      expect(page.url()).toContain(targetRoute);
    });
  });

  test.describe('Accessibility Tests', () => {
    test('should show a focus ring for keyboard users', async ({ page }) => {
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      // Links use the browser outline; buttons and fields draw a ring.
      const visible = await page.locator(':focus').evaluate((el) => {
        const style = window.getComputedStyle(el);
        return style.outlineStyle !== 'none' || style.boxShadow !== 'none';
      });
      expect(visible).toBe(true);
    });
  });

  test.describe('Primary Color Usage Tests', () => {
    test('should mark the active navigation item with the sign colour', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      const active = page.locator('header nav [aria-current="page"]');
      await expect(active).toHaveCSS('background-color', 'rgb(0, 118, 122)');
    });

    test('should show the logo in the header', async ({ page }) => {
      await expect(page.locator('header img')).toBeVisible();
    });
  });
});
