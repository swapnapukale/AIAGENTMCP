import re
from playwright.sync_api import Page, expect

def test_login_to_orangehrm_and_click_admin(page: Page):
    page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    page.wait_for_load_state('networkidle')

    page.fill('input[name="username"]', 'Admin')
    page.fill('input[name="password"]', 'admin123')
    page.click('button[type="submit"]')

    admin_link = page.locator('a:has-text("Admin")')
    expect(admin_link).to_be_visible(timeout=10000)
    admin_link.click()

    page.wait_for_load_state('networkidle')
    expect(page).to_have_url(re.compile('admin', re.IGNORECASE))
